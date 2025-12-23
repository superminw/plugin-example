import {getOnMessageFunction, setValue, getValue, clearAllKey} from "./init";
import {BackgroundService} from "../service/background-service";


export const addAllListener = () => {
    const backgroundService = new BackgroundService();

    /**
     * 浏览器启动时监听
     * (效果存疑，后续测试)
     */
    chrome.runtime.onStartup.addListener(() => {
        clearAllKey().then();
    });

    /**
     * 接收popup和content的执行请求,通信监听
     */
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.function === undefined || request.function === '') {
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

    /**
     * 连接监听
     */
    chrome.runtime.onConnect.addListener((port) => {
    });

    /**
     * tab active监听
     */
    chrome.tabs.onActivated.addListener((activeInfo) => {
    });

    /**
     * tab update监听
     */
    chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    });

    /**
     * tab remove监听
     */
    chrome.tabs.onRemoved.addListener((tabId) => {

    });

    /**
     * alarm事件过去时监听
     */
    chrome.alarms.onAlarm.addListener((alarm) => {

    });

    /**
     * 插件安装时、浏览器更新时、插件更新时、另一插件包含的此插件使用的模块更新时，触发
     */
    chrome.runtime.onInstalled.addListener((details) => {
        if (details.reason === chrome.runtime.OnInstalledReason.INSTALL || details.reason === chrome.runtime.OnInstalledReason.UPDATE){
            clearAllKey().then();
        }
    });

    /**
     * web request完成时监听
     */
    chrome.webRequest.onCompleted.addListener((details) => {

    }, {urls: ["<all_urls>"]});

    /**
     * web request error时监听
     */
    chrome.webRequest.onErrorOccurred.addListener((details) => {

    }, {urls: ["<all_urls>"]});

    /**
     * web request 开始前监听
     */
    chrome.webRequest.onBeforeRequest.addListener((details) => {

    }, {urls: ["<all_urls>"]});

    /**
     * web request 重定向监听
     */
    chrome.webRequest.onBeforeRedirect.addListener((details) => {

    }, {urls: ["<all_urls>"]});

};
