import {isEmpty} from "../lib/common";


/**
 * 向content发送通信请求的函数封装
 * @param tabId
 * @param thisFunction
 * @param args
 * @param needCallback
 * @returns {Promise<unknown>|null}
 */
export const sendContentMessage = (tabId, thisFunction, args, needCallback = false) => {
    if (isEmpty(thisFunction)) {
        console.log("function name must exist");
        return null;
    }
    if (needCallback === true) {
        //需要回调的函数封装
        return new Promise((resolve, reject) => {
            chrome.tabs.sendMessage(tabId,
                {function: thisFunction, args: args, needCallback: needCallback},
                (response) => {
                    resolve(response);
                });
        });
    } else {
        //不需要回调的函数封装
        return new Promise((resolve, reject) => {
            chrome.tabs.sendMessage(tabId, {function: thisFunction, args: args, needCallback: needCallback});
            resolve();
        });
    }
};
