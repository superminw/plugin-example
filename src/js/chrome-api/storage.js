/**
 * 修改syncStorage
 * @param key
 * @param value
 */
export const setSyncStorage = (key, value) => {
    let data = {};
    data[key] = value;
    try {
        chrome.storage.sync.set(data);
    }catch (err){
        console.log(err);
    }
};

/**
 * 获取syncStorage
 * @param key
 * @returns {Promise<unknown>}
 */
export const getSyncStorage = (key) => {
    return new Promise((resolve, reject) => {
        chrome.storage.sync.get([key], function (result) {
            resolve(result[key]);
        });
    })
};

/**
 * 获取localStorage
 * @param key
 * @returns {Promise<unknown>}
 */
export const getLocalStorage = (key) => {
    return new Promise((resolve, reject) => {
        chrome.storage.local.get([key], function (result) {
            resolve(result[key]);
        });
    })
};

/**
 * 修改localStorage
 * @param key
 * @param value
 */
export const setLocalStorage = (key, value) => {
    let data = {};
    data[key] = value;
    try {
        chrome.storage.local.set(data);
    }catch (err){
        console.log(err);
    }
};