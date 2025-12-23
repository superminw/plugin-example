import {setOnMessageFunction} from "../content-component/init";
import {addAllListener, sendBackgroundMessage} from "../content-component/communication";
import {ContentService} from "../service/content-service";

const initData = async () => {

}

const initOnMessageFunction = () => {
    setOnMessageFunction();
    addAllListener();
}

export const main = async () => {
    let contentService = new ContentService();
    initOnMessageFunction();
    await initData();
    contentService.clickCloudflareChallenge().then();
}

main().then();

require('../../css/init.scss');
require('../../css/content.scss');