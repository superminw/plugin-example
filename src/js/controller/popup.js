import {PopupService} from "../service/popup-service";
import {sendBackgroundMessage} from "../popup-component/communication";


const initData = () => {

}

export const main = async () => {
    let popupService = new PopupService();
    await initData();
    await popupService.popupMainTask();
}

main().then();
require('../../css/init.scss');
require('../../css/popup.scss');