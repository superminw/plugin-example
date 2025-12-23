import {CommonService} from "./common-service";
import {getValue, setValue} from "../background-component/init";
import {isEmpty} from "../lib/common";
import {createTabs} from "../chrome-api/tabs";

export class BackgroundService extends CommonService{
    test = () =>{
        console.log('???', new Date().getTime());
    }
}