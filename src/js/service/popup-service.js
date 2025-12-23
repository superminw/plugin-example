import {CommonService} from "./common-service";
import Popup from "../../view/popup.vue";
import {ref, reactive, createSSRApp} from 'vue';
import {queryTabs} from "../chrome-api/tabs";
import {sendBackgroundMessage} from "../popup-component/communication";
import router from "../popup-component/routes";

export class PopupService extends CommonService{
    async popupMainTask(){
        let tabs = await queryTabs({active: true, currentWindow: true});
        let thisContentTab = tabs[0];
        const app = createSSRApp(Popup);
        app.use(router);
        let tabUrl = await sendBackgroundMessage("test", {tabId: thisContentTab.id}, true);
        app.provide("tabUrl", tabUrl);
        app.mount("#popup-main");
    }
}