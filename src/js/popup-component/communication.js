import {isEmpty} from "../lib/common";

/**
 * 向background发送通信请求
 * @param thisFunction
 * @param args
 * @param needCallback
 * @returns {Promise<unknown>|null}
 */
export const sendBackgroundMessage = (thisFunction, args, needCallback = false) => {
    if (isEmpty(thisFunction)) {
        console.log("function name must exist");
        return null;
    }
    if (needCallback === true) {
        return new Promise((resolve, reject) => {
            chrome.runtime.sendMessage(
                {function: thisFunction, args: args, needCallback: needCallback},
                (response) => {
                    resolve(response);
                });
        });
    } else {
        return new Promise((resolve, reject) => {
            chrome.runtime.sendMessage({function: thisFunction, args: args, needCallback: needCallback});
            resolve();
        });
    }
};

/**
 * 向content发送通信请求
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
        return new Promise((resolve, reject) => {
            chrome.tabs.sendMessage(tabId,
                {function: thisFunction, args: args, needCallback: needCallback},
                (response) => {
                    resolve(response);
                });
        });
    } else {
        return new Promise((resolve, reject) => {
            chrome.tabs.sendMessage(tabId, {function: thisFunction, args: args, needCallback: needCallback});
            resolve();
        });
    }
};