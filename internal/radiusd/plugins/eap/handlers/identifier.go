package handlers

// nextRequestIdentifier is the Identifier of a new EAP-Request that follows
// an EAP-Response.
//
// RFC 3748 §4.1: the Identifier is one octet. A retransmitted Request MUST
// keep the Identifier of the Request already sent, and any new
// (non-retransmission) Request MUST modify it. The successor of 255 is 0
// because the field is a uint8; the addition below is that wrap.
//
// This server does not retransmit. RFC 3748 §4.1 leaves retransmission to
// the authenticator (the NAS), which saves the Request and resends that
// same packet. Success and Failure are not Requests: their Identifier MUST
// match the Response they answer (RFC 3748 §4.2) and must not be produced
// here.
func nextRequestIdentifier(responseID uint8) uint8 {
	return responseID + 1
}
