import {
  List,
  Datagrid,
  TextField,
  DateField,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  SelectInput,
  Create,
  Show,
  SimpleShowLayout,
  FilterButton,
  TopToolbar,
  CreateButton,
  ExportButton,
  useTranslate,
} from 'react-admin';

const SettingsListActions = () => (
  <TopToolbar>
    <FilterButton />
    <CreateButton />
    <ExportButton />
  </TopToolbar>
);

const useSettingsChoices = () => {
  const translate = useTranslate();
  return ['system', 'radius', 'security', 'network', 'email', 'other'].map((id) => ({
    id,
    name: translate(`resources.system/settings.types.${id}`, { _: id }),
  }));
};

const SettingsFilters = () => {
  const translate = useTranslate();
  return [
    <TextInput
      key="type"
      label={translate('resources.system/settings.fields.type')}
      source="type"
      alwaysOn
    />,
    <TextInput
      key="name"
      label={translate('resources.system/settings.fields.name')}
      source="name"
    />,
  ];
};

export const SystemSettingsList = () => {
  const translate = useTranslate();
  const filters = SettingsFilters();
  return (
    <List actions={<SettingsListActions />} filters={filters}>
      <Datagrid rowClick="edit">
        <TextField source="id" label={translate('resources.system/settings.fields.id')} />
        <TextField source="type" label={translate('resources.system/settings.fields.type')} />
        <TextField source="name" label={translate('resources.system/settings.fields.name')} />
        <TextField source="value" label={translate('resources.system/settings.fields.value')} />
        <TextField source="sort" label={translate('resources.system/settings.fields.sort')} />
        <TextField source="remark" label={translate('resources.system/settings.fields.remark')} />
        <DateField
          source="created_at"
          label={translate('resources.system/settings.fields.created_at')}
          showTime
        />
        <DateField
          source="updated_at"
          label={translate('resources.system/settings.fields.updated_at')}
          showTime
        />
      </Datagrid>
    </List>
  );
};

export const SystemSettingsEdit = () => {
  const translate = useTranslate();
  const choices = useSettingsChoices();
  return (
    <Edit>
      <SimpleForm>
        <TextInput source="id" disabled />
        <SelectInput
          source="type"
          label={translate('resources.system/settings.fields.type')}
          required
          choices={choices}
        />
        <TextInput
          source="name"
          label={translate('resources.system/settings.fields.name')}
          required
        />
        <TextInput
          source="value"
          label={translate('resources.system/settings.fields.value')}
          required
          multiline
          minRows={3}
        />
        <NumberInput
          source="sort"
          label={translate('resources.system/settings.fields.sort')}
          defaultValue={0}
        />
        <TextInput
          source="remark"
          label={translate('resources.system/settings.fields.remark')}
          multiline
          minRows={2}
        />
      </SimpleForm>
    </Edit>
  );
};

export const SystemSettingsCreate = () => {
  const translate = useTranslate();
  const choices = useSettingsChoices();
  return (
    <Create>
      <SimpleForm>
        <SelectInput
          source="type"
          label={translate('resources.system/settings.fields.type')}
          required
          defaultValue="system"
          choices={choices}
        />
        <TextInput
          source="name"
          label={translate('resources.system/settings.fields.name')}
          required
        />
        <TextInput
          source="value"
          label={translate('resources.system/settings.fields.value')}
          required
          multiline
          minRows={3}
        />
        <NumberInput
          source="sort"
          label={translate('resources.system/settings.fields.sort')}
          defaultValue={0}
        />
        <TextInput
          source="remark"
          label={translate('resources.system/settings.fields.remark')}
          multiline
          minRows={2}
        />
      </SimpleForm>
    </Create>
  );
};

export const SystemSettingsShow = () => {
  const translate = useTranslate();
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" label={translate('resources.system/settings.fields.id')} />
        <TextField source="type" label={translate('resources.system/settings.fields.type')} />
        <TextField source="name" label={translate('resources.system/settings.fields.name')} />
        <TextField source="value" label={translate('resources.system/settings.fields.value')} />
        <TextField source="sort" label={translate('resources.system/settings.fields.sort')} />
        <TextField source="remark" label={translate('resources.system/settings.fields.remark')} />
        <DateField
          source="created_at"
          label={translate('resources.system/settings.fields.created_at')}
          showTime
        />
        <DateField
          source="updated_at"
          label={translate('resources.system/settings.fields.updated_at')}
          showTime
        />
      </SimpleShowLayout>
    </Show>
  );
};
