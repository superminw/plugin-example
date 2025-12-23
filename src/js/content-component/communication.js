import {isEmpty} from "../lib/common";
import {getOnMessageFunction} from "./init";

/**
 * 向background发送消息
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
 * content加载监听事件的函数
 */
export const addAllListener = () => {
    //接收popup和background的执行请求,通信监听
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.function === undefined || request.function === '' || request.function === null) {
            console.log('error, please input function name.');
            sendResponse('error, please input function name.');
        } else {
            if (request.needCallback === true) {
                try {
                    new Promise(async (resolve) => {
                        let response = await getOnMessageFunction()[request.function](request.args, sender);
                        sendResponse(response);
                        resolve(response);
                    }).then();
                } catch (err) {
                    console.log('err: ' + err + ' \n on function: ' + request.function);
                    sendResponse(err);
                }
                return true;
            } else {
                try {
                    getOnMessageFunction()[request.function](request.args, sender);
                } catch (err) {
                    console.log('err: ' + err + ' \n on function: ' + request.function);
                }
            }
        }
    });
};