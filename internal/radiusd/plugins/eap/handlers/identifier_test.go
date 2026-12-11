package handlers

import (
	"context"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"github.com/talkincode/toughradius/v9/internal/radiusd/plugins/eap"
	"layeh.com/radius"
	"layeh.com/radius/rfc2865"
	"layeh.com/radius/rfc2869"
)

// TestNextRequestIdentifier locks the RFC 3748 §4.1 successor, including the
// one-octet wrap from 255 to 0. A new Request must modify the Identifier; a
// retransmission of a Request already sent must not call this function.
func TestNextRequestIdentifier(t *testing.T) {
	t.Parallel()

	tests := []struct {
		name string
		in   uint8
		want uint8
	}{
		{name: "zero", in: 0, want: 1},
		{name: "one", in: 1, want: 2},
		{name: "typical", in: 122, want: 123},
		{name: "penultimate", in: 254, want: 255},
		{name: "wraps at 255", in: 255, want: 0},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			t.Parallel()
			got := nextRequestIdentifier(tt.in)
			assert.NotEqual(t, tt.in, got, "a new Request must modify the Identifier")
			assert.Equal(t, tt.want, got)
		})
	}
}

// TestHandleIdentity_NewRequestIdentifier checks every method whose Identity
// handler emits a new EAP-Request. The Request Identifier must differ from the
// preceding EAP-Response/Identity, and 255 must wrap to 0 (RFC 3748 §4.1).
func TestHandleIdentity_NewRequestIdentifier(t *testing.T) {
	t.Parallel()

	methods := []struct {
		name    string
		handler eap.EAPHandler
		eapType uint8
	}{
		{name: "eap-tls", handler: NewTLSHandler(), eapType: eap.TypeTLS},
		{name: "eap-ttls", handler: NewTTLSHandler(), eapType: eap.TypeTTLS},
		{name: "eap-peap", handler: NewPEAPHandler(), eapType: eap.TypePEAP},
		{name: "eap-md5", handler: NewMD5Handler(), eapType: eap.TypeMD5Challenge},
		{name: "eap-mschapv2", handler: NewMSCHAPv2Handler(), eapType: eap.TypeMSCHAPv2},
		{name: "eap-otp", handler: NewOTPHandler(), eapType: eap.TypeOTP},
	}
	cases := []struct {
		name     string
		response uint8
		want     uint8
	}{
		{name: "differs from response", response: 7, want: 8},
		{name: "wraps at 255", response: 255, want: 0},
	}

	for _, method := range methods {
		for _, tc := range cases {
			t.Run(method.name+"/"+tc.name, func(t *testing.T) {
				t.Parallel()
				got := identityRequestIdentifier(t, method.handler, tc.response)
				assert.NotEqual(t, tc.response, got, "new Request reused the preceding Response Identifier")
				assert.Equal(t, tc.want, got)

				// The Identifier is a function of the Response, not a counter.
				// Building the Request again for the same Response Identifier
				// (a RADIUS retransmit of that Identity) yields the same
				// Request Identifier. The NAS retransmits the Request it
				// already holds; this server does not mint another one.
				again := identityRequestIdentifier(t, method.handler, tc.response)
				assert.Equal(t, got, again)
			})
		}
	}
}

// TestMSCHAPv2HandleIdentity_MSIdentifierFollowsEAPIdentifier checks that the
// MS-CHAPv2-ID copied into the Challenge is the new EAP Identifier, including
// when that Identifier wraps. The peer echoes this value (RFC 2759); it must
// not stay equal to the Identity response.
func TestMSCHAPv2HandleIdentity_MSIdentifierFollowsEAPIdentifier(t *testing.T) {
	t.Parallel()

	for _, responseID := range []uint8{1, 255} {
		eapMsg := identityChallenge(t, NewMSCHAPv2Handler(), responseID)
		require.GreaterOrEqual(t, len(eapMsg), 7)
		assert.Equal(t, uint8(eap.TypeMSCHAPv2), eapMsg[4])
		assert.Equal(t, eapMsg[1], eapMsg[6], "MS-CHAPv2-ID must equal the Challenge EAP Identifier")
		assert.NotEqual(t, responseID, eapMsg[6])
		assert.Equal(t, nextRequestIdentifier(responseID), eapMsg[6])
	}
}

func identityRequestIdentifier(t *testing.T, handler eap.EAPHandler, responseID uint8) uint8 {
	t.Helper()
	return identityChallenge(t, handler, responseID)[1]
}

func identityChallenge(t *testing.T, handler eap.EAPHandler, responseID uint8) []byte {
	t.Helper()

	packet := radius.New(radius.CodeAccessRequest, []byte("secret"))
	require.NoError(t, rfc2865.UserName_SetString(packet, "ident-user"))

	writer := &mockResponseWriter{}
	ctx := &eap.EAPContext{
		Context:        context.Background(),
		Request:        &radius.Request{Packet: packet},
		ResponseWriter: writer,
		EAPMessage: &eap.EAPMessage{
			Code:       eap.CodeResponse,
			Identifier: responseID,
			Type:       eap.TypeIdentity,
			Data:       []byte("ident-user"),
		},
		StateManager: newMockStateManagerForTest(),
		Secret:       "secret",
	}

	handled, err := handler.HandleIdentity(ctx)
	require.NoError(t, err)
	require.True(t, handled)
	require.NotNil(t, writer.response)
	assert.Equal(t, radius.CodeAccessChallenge, writer.response.Code)

	eapData, err := rfc2869.EAPMessage_Lookup(writer.response)
	require.NoError(t, err)
	require.GreaterOrEqual(t, len(eapData), 5)
	assert.Equal(t, uint8(eap.CodeRequest), eapData[0])
	assert.Equal(t, handler.EAPType(), eapData[4])
	return eapData
}
