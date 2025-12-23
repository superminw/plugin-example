/**
 * 获取版本号
 * @returns {*}
 */
export const getVersion = () => {
    return chrome.runtime.getManifest().version;
};

/**
 * 创建连接事件,会被chrome.runtime.onConnect.addListener监听捕获
 * @param argument_1
 * @param argument_2
 */
export const connectListener = (argument_1, argument_2) => {
    if (argument_2 === undefined){
        chrome.runtime.connect(argument_1);
    } else {
        chrome.runtime.connect(argument_1, argument_2);
    }
}