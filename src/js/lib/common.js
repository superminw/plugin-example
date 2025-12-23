const MD5 = require("crypto-js/md5");

export const isEmpty = (val) => {
    return val === undefined || val === null || val === false || val === 0 || val === '' || val === '' || val.constructor === Array && val.length === 0 || val.constructor === Object && Object.keys(val).length === 0;
};

export const getManifestVersion = () => {
    return chrome.runtime.getManifest().manifest_version;
}

export const getRandomToken = () => {
    let randomPool = new Uint8Array(16);
    crypto.getRandomValues(randomPool);
    let hex = '';
    for (let i = 0; i < randomPool.length; ++i) {
        hex += randomPool[i].toString(16);
    }
    hex += new Date().getTime().toString(16);
    return hex;
}

export const sleep = (milliseconds = 0) => {
    return new Promise((resolve) => {
        if (typeof milliseconds === 'number' && milliseconds > 0) {
            setTimeout(resolve, milliseconds);
        } else {
            resolve();
        }
    });
};

// 清洗url
export const getDomain = (url) => {
    if (isEmpty(url) || url.startsWith("chrome://")){
        return "unknown-host";
    }
    let urlObject;
    try {
        urlObject = new URL(url);
    }catch (err) {
        return "unknown-host";
    }
    if (urlObject.protocol !== 'https:' && urlObject.protocol !== 'http:') {
        return "unknown-host";
    }

    return urlObject.hostname;
};

/**
 * 获取值md5加密后的结果
 * @param val
 * @returns {string|*}
 */
export const getMD5Encryption = (val) => {
    if (typeof val === 'string' && val.length <= 64) {
        return MD5(val).toString();
    }
    return '';
};

/**
 * 获取本周一0点和下周一0点时间戳
 * 返回值: timeStart为本周一零点的时间戳; timeEnd为下周一零点的时间戳.
 * @returns {{timeEnd: number, timeStart: number}}
 */
export const getThisWeekRange = () => {
    let now = new Date();
    let thisWeekDay = now.getDay();
    let nowTime = now.getTime();
    if (thisWeekDay === 0) thisWeekDay = 7;
    let monday = nowTime - (thisWeekDay - 1) * 86400 * 1000;
    let timeStart = new Date(monday).setHours(0, 0, 0);
    let timeEnd = timeStart + 7 * 86400 * 1000;
    return {timeStart: timeStart, timeEnd: timeEnd}
}

/**
 * 获取文本对应的货币
 * @param originText
 * @returns {number|*|string}
 */
export const getParseCurrency = (originText) => {
    const currencyObj = [
        {'SR': ['([^a-z]|\\b)SR([^a-z]|\\b)', '([^a-z]|\\b)SAR([^a-z]|\\b)']},
        {'AU$': ['([^SC]|\\b|^)A\s?\$', 'AU\s?\$', '\$\s?AU', 'AUD', 'AUD\s?\$', '\$\s?AUD']},
        {'R$': ['([^a-z]|\\b)R\s?\$', '([^a-z]|\\b)RD([^a-z]|\\b)', 'RD\s?\$']},
        {'CA$': ['C\s?\$', 'CA\s?\$', '\$\s?CA', '\$\s?CAN', 'CAN\s?\$', '([^a-z]|\\b)CAD([^a-z]|\\b)', '([^a-z]|\\b)CAN([^a-z]|\\b)']},
        {'NZ$': ['NZ\s?\$', 'NZD']},
        {'NT$': ['NT\s?\$', 'TWD']},
        {'HK$': ['HK\s?\$', 'HKD']},
        {'S$': ['([^U]|\\b|^)S\s?\$', 'SGD']},
        {'DKK': ['DKK', 'DKr']},
        {'¥': ['¥', '￥', 'CNY']},
        {'$': ['\$', 'US\s?\$', '\$\s?US', 'USA\s?\$', '\$\s?USA', 'USD', '美元']},
        {'£': ['GBP', '£GBP', 'GBP£', '£GB', '£', '￡', '英镑']},
        {'€': ['€', 'EUR', '欧元']},
        {'Rs': ['Rs', 'Re', 'INR', '₹']},
        {'ILS': ['ILS', 'NIS', 'دولارًا']},
        {'MXN': ['MXN']},
        {'AED': ['AED']},
        {'zł': ['zł']},
        {'AZN': ['AZN']},
        {'CHF': ['CHF']},
        {'R': ['R']},
        {'CZK': ['CZK']},
        {'руб': ['руб']},
    ];
    const initCurrency = () => {
        let pattenArray = [];
        for (let items of currencyObj){
            for (let key of Object.keys(items)){
                let thisPatten = "(";
                thisPatten += items[key].join("|");
                thisPatten += ")";
                pattenArray.push({key: key, patten: new RegExp(thisPatten, 'i')});
            }
        }
        return pattenArray;
    }
    let pattenArray = initCurrency();
    const getFormatCurrency = () => {
        if (originText === '$NaN') return NaN;
        for (let items of pattenArray){
            if (items.patten.test(originText.trim())){
                return items.key;
            }
        }
        return '';
    }
    return getFormatCurrency();
}