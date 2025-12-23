/**
 * 创建一个定时
 * @param name
 * @param alarmInfo
 */
export const createAlarms = (name, alarmInfo) => {
    chrome.alarms.create(name, alarmInfo);
}