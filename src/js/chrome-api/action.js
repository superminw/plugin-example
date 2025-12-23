
/**
 * 修改popup图标的封装
 * @param details
 * @returns {Promise<unknown>}
 */
export const setIconAction = (details) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.action.setIcon(details, (response) => {
                resolve(response)
            });
        } catch (err) {
            console.log(err);
            reject(err);
        }
    });
};

/**
 * 修改popup图标右下的提示文本的封装
 * @param details
 * @returns {Promise<unknown>}
 */
export const setBadgeTextAction = (details) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.action.setBadgeText(details, (response) => {
                resolve(response)
            });
        } catch (err) {
            console.log(err);
            reject(err);
        }
    });
};

/**
 * 修改popup图标右下的提示文本的背景颜色的封装
 * @param details
 * @returns {Promise<unknown>}
 */
export const setBadgeBackgroundColorAction = (details) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.action.setBadgeBackgroundColor(details, (response) => {
                resolve(response)
            });
        } catch (err) {
            console.log(err);
            reject(err);
        }
    });
};
