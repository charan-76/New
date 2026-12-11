import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'c09237a558b94132af9e89955dd63237'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '0752656c0ee64f049f8adeab0de3ae82'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '9c86e9d0f48f4bb3ad0328eececf8181'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '46d4d3a827d74c529bfff45681e298aa'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'ebd30cefb870462fa0f119fc3991644a'
                    }
                }
            }
        }
    }
}
