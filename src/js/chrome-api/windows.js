/**
 * 新建一个window窗口
 * @param createData
 * @returns {Promise<unknown>}
 */
export const createWindows = (createData) => {
    return new Promise((resolve, reject) => {
        try {
            chrome.windows.create(createData, (window) => {
                resolve(window);
            });
        }catch (err) {
            console.log(err);
            reject(err);
        }
    });
};

/**
 * 获取当前window窗口
 * @returns {Promise<unknown>}
 */
export const getCurrentWindow = () => {
    return new Promise((resolve, reject) => {
        try {
            chrome.windows.getCurrent((window) => {
                resolve(window);
            });
        }catch (err) {
            console.log(err);
            reject(err);
        }
    });
};