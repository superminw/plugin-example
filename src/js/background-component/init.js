import {setSyncStorage, getSyncStorage, getLocalStorage, setLocalStorage} from "../chrome-api/storage";
import {browserName} from "../lib/browser";

const localforage = require('localforage');

//background全局变量
const temporaryStorage = {}

//background通信全局变量
const onMessageFunction = {};

//localforage和syncStorage持久化数据前缀
const storageKeyPrefix = "web-ext-persistence-";

//localforage临时数据前缀
const temporaryStorageKeyPrefix = "web-ext-temporary-";


/**
 * 获取值方法,异步方法,封装了localforage和syncStorage
 * @param key
 * @returns {Promise<null|*>}
 */
export const getValue = async (key) => {
    let res = null;
    if (temporaryStorage.hasOwnProperty(key)) {
        res = temporaryStorage[key];
    }
    if (res !== null && res !== undefined) {
        return res;
    }

    try {
        let tempRes = await localforage.getItem(temporaryStorageKeyPrefix + key);
        res = decodeEncapsulationValue(tempRes);
        if (res !== null && res !== undefined) {
            return res;
        }
    } catch (err) {
        console.log('err: ' + err + ' \n key: ' + key);
        res = null;
    }

    try {
        if (res === null || res === undefined) {
            if (browserName !== "firefox" && browserName !== "default") {
                res = await getSyncStorage(storageKeyPrefix + key);
            } else {
                res = await getLocalStorage(storageKeyPrefix + key);
            }
        }
    } catch (err) {
        console.log('err: ' + err + ' \n key: ' + key);
        res = null;
    }

    try {
        if (res === null || res === undefined) {
            res = await localforage.getItem(storageKeyPrefix + key);
        }
    } catch (err) {
        console.log('err: ' + err + ' \n key: ' + key);
        res = null;
    }
    return res;
};

/**
 * 不建议存储null以及undefined,会存在bug
 * @param key
 * @param value
 * @param requirePersistence
 * @param requireSynchronize
 */
export const setValue = (key, value, requirePersistence = false, requireSynchronize = false) => {
    temporaryStorage[key] = value;
    localforage.setItem(temporaryStorageKeyPrefix + key, encapsulationValue(value)).catch((err) => {
        console.log('err: ' + err + ' \n key: ' + key);
    });
    if (requirePersistence) {
        localforage.setItem(storageKeyPrefix + key, value).catch((err) => {
            console.log('err: ' + err + ' \n key: ' + key);
        });
    }
    if (requireSynchronize) {
        if (browserName !== "firefox" && browserName !== "default") {
            setSyncStorage(storageKeyPrefix + key, value);
        } else {
            setLocalStorage(storageKeyPrefix + key, value);
        }
    }
};

/**
 * 获取监听总函数对象
 * @returns {{}}
 */
export const getOnMessageFunction = () => {
    return onMessageFunction;
}

/**
 * 将需要通信的方法添加到监听事件中
 * @param functionName
 * @param functionBody
 */
export const setOnMessageFunction = (functionName, functionBody) => {
    if (functionName !== null && functionName !== undefined) {
        onMessageFunction[functionName] = functionBody;
    }
}

/**
 * 封装value临时值存储
 * @param value
 * @returns {{timeStamp: number, encapsulationValue: *}}
 */
export const encapsulationValue = (value) => {
    return {
        encapsulationValue: value,
        encapsulationTimeStamp: new Date().getTime(),
    }
}

/**
 * 取出封装的临时值存储value
 * @param valueObj
 * @returns {*}
 */
export const decodeEncapsulationValue = (valueObj) => {
    if (valueObj === null || valueObj === undefined){
        return valueObj;
    }
    if (valueObj.encapsulationValue !== null && valueObj.encapsulationValue !== undefined) {
        return valueObj.encapsulationValue;
    }
    return valueObj;
}

/**
 * 清除临时存储值
 * @returns {Promise<void>}
 */
export const clearAllKey = async () => {
    let lastTime = new Date().getTime() - 3000;
    let keyArray = [];
    try{
        keyArray = await localforage.keys();
    }catch (err) {
        keyArray = [];
    }
    for (let i in keyArray) {
        if (keyArray[i].toString().startsWith(temporaryStorageKeyPrefix)) {
            try {
                let tempValue = await localforage.getItem(keyArray[i]);
                if (tempValue.encapsulationTimeStamp === null || tempValue.encapsulationTimeStamp === undefined || tempValue.encapsulationTimeStamp < lastTime) {
                    localforage.removeItem(keyArray[i]).catch((err) => {
                        console.log('err: ' + err + ' \n key: ' + keyArray[i]);
                    });
                }
            } catch (err) {
                console.log('err: ' + err + ' \n key: ' + keyArray[i]);
            }
        }
    }
}