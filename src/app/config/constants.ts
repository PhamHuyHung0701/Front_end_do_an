export const KEY_STORE = {
    USER_INFO: 'UI',
    FULL_NAME: 'FullName',
    TOKEN: 'Token',
    ACCOUNT: 'Account',
    LOCALIZATION: 'Language',
    PERMISSION: 'Permission',
    MENU: 'Menu',
    ROLE_CODE: 'RoleCode'
};

export const MESSAGE = {
    SEVERITY: {
        SUCCESS: 'success',
        INFO: 'info',
        WARN: 'warn',
        ERROR: 'error'
    }
};

export const HTTP_METHOD = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE',
    PATCH: 'PATCH'
};

export const REGEX = {
    PASSWORD_STRONG: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_])[A-Za-z\\d\\W_]{8,100}$',
    DIGIT: '',
    CHARACTER: ''
};

export const COMMON_VALUE = {
    LIFE_TIME_MESSAGE: 3000,
    DEFAULT_TIMEOUT: 100,
    DEFAULT_ROUTE: ''
};

export const LANGUAGES = {
    DEFAULT_LANGUAGE: 'vi',
    SUPPORTED_LANGUAGES: [
        {
            code: 'en',
            name: 'LANGUAGE.EN',
            icon: 'assets/i18n/flags/us-flag-icon.svg'
        },
        {
            code: 'vi',
            name: 'LANGUAGE.VI',
            icon: 'assets/i18n/flags/vi-flag-icon.svg'
        },
        {
            code: 'lo',
            name: 'LANGUAGE.LO',
            icon: 'assets/i18n/flags/lo-flag-icon.svg'
        },
        {
            code: 'zh',
            name: 'LANGUAGE.ZH',
            icon: 'assets/i18n/flags/zh-flag-icon.svg'
        }
    ]
};

export const RESPONSE_CODE = {
    SUCCESS: '0',
    DEFAULT_ERROR: '1'
};

export const ICON_TYPE = {
    NON: 0,
    CLASS: 1,
    SVG: 2
};

export const OPTION_SET_CODE = {
    ICON_TYPE: 'ICON_TYPE',
    MODEL_STATUS: 'MODEL_STATUS',
    CHATBOT_STATUS: 'CHATBOT_STATUS',
    SYNC_ELK_STATUS: 'SYNC_ELK_STATUS',
    SOURCE_FILE: 'SOURCE_FILE'
};
