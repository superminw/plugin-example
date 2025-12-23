/**
 * 移除tab
 * @param tabId
 * @returns {Promise<unknown>}
 */
export const removeTabs = (tabId) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.tabs.remove(tabId, (tabId) => resolve(tabId));
        }catch (err) {
            console.log(err);
            reject(err);
        }
    });
};

/**
 * 创建tab
 * @param details
 * @returns {Promise<unknown>}
 */
export const createTabs = (details) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.tabs.create(details, (tab) => {
                resolve(tab);
            });
        }catch (err) {
            console.log(err);
            reject(err);
        }
    });
};

/**
 * 获取tab的一些信息
 * @param tabId
 * @returns {Promise<unknown>}
 */
export const getTabs = (tabId) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.tabs.get(tabId, (tab) => resolve(tab));
        }catch (err) {
            console.log(err);
            reject(err);
        }
    });
};

/**
 * 获取具有指定属性的所有tab
 * @param queryInfo
 * @returns {Promise<unknown>}
 */
export const queryTabs = (queryInfo) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.tabs.query(queryInfo, (tabs) => {
                resolve(tabs);
            });
        }catch (err) {
            console.log(err);
            reject(err);
        }
    });
};