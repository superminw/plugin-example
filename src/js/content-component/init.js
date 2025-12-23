//content全局变量
const temporaryStorage = {}

//background通信全局变量
const listenerFunction = {};


/**
 * 获取值
 * @param key
 * @returns {null}
 */
export const getValue = (key) => {
    let response = null;
    if (temporaryStorage.hasOwnProperty(key)) {
        response = temporaryStorage[key];
    }
    if (response !== null && response !== undefined) {
        return response;
    }
    return response;
};

/**
 * 允许存储null或者undefined,但不建议存
 * @param key
 * @param val
 */
export const setValue = (key, val) => {
    temporaryStorage[key] = val;
};

/**
 * 获取监听总函数对象
 * @returns {*}
 */
export const getOnMessageFunction = () => {
    return listenerFunction;
}

/**
 * 将需要通信的方法添加到监听事件中
 * @param functionName
 * @param functionBody
 */
export const setOnMessageFunction = (functionName, functionBody) => {
    if (functionName !== null && functionName !== undefined) {
        listenerFunction[functionName] = functionBody;
    }
}