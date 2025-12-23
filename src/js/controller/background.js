import {setOnMessageFunction} from "../background-component/init";
import {addAllListener} from "../background-component/add-listener";
import {BackgroundService} from "../service/background-service";

const initData = async () => {
    
}

const initOnMessageFunction = () => {
    let backgroundService = new BackgroundService();
    setOnMessageFunction("test", backgroundService.test.bind(backgroundService));
    addAllListener();
}

export const main = async () => {
    let backgroundService = new BackgroundService();
    initOnMessageFunction();
    await initData();
    backgroundService.test();
}

main().then();