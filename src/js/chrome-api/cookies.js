/**
 * 获取cookie
 * @param details
 * @returns {Promise<unknown>}
 */
export const getCookie = (details) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.cookies.get(details, (cookie) => resolve(cookie));
        } catch (err) {
            console.log(err);
            reject(err);
        }
    })
};

/**
 * 修改cookie
 * @param details
 */
export const setCookie = (details) => {
    chrome.cookies.set(details);
};

/**
 * 删除cookie
 * @param details
 */
export const removeCookie = (details) => {
    try {
        chrome.cookies.remove(details);
    } catch (err) {
        console.log(err);
    }
};