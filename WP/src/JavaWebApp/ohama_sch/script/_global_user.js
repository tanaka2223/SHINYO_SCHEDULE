/*****************************************************
	日付変換共通関数
*****************************************************/
function DateConvert(event) {
	//イベントが起こったオブジェクト
	var objEvent = event.srcElement;

	var today = '00';
	var pDate = objEvent.value;
	var pYear = new Date();
	var pYear2 = pYear.getFullYear();
	var pMonth = pYear.getMonth() + 1;
	var pDay = pYear.getDate();

	if (pMonth < 10) { pMonth = '0' + pMonth }
	if (pDay < 10) { pDay = '0' + pDay }

	if (pDate != '') {
		if (pDate == today) {
			pDate = pYear2 + '/' + pMonth + '/' + pDay;
		}
		else {
			j_date = pDate.replace('/', '');
			j_date = j_date.replace('/', '');
			l_date = j_date.length;

			for (i = 0; i < l_date; i++) {
				if (j_date.charAt(i) < "0" || j_date.charAt(i) > "9") {
					pDate = ''
					return pDate;
				}
			}

			if (l_date == 1 || l_date == 2) {
				if (l_date == 1) {
					pDate = '0' + pDate
				}
				pDate = pYear2 + '/' + pMonth + '/' + pDate;
			}
			if (l_date == 3 || l_date == 4) {
				if (l_date == 3) {
					pDate = '0' + pDate
				}
				pDate = pYear2 + '/' + pDate.slice(0, 2) + '/' + pDate.slice(2, 4);
			}
			if (l_date >= 5) {
				if (l_date == 5) {
					pDate = '200' + j_date.slice(0, 1) + '/' + j_date.slice(1, 3) + '/' + j_date.slice(3, 5);
				}
				if (l_date == 6) {
					pDate = '20' + j_date.slice(0, 2) + '/' + j_date.slice(2, 4) + '/' + j_date.slice(4, 6);
				}
				if (l_date == 7) {
					pDate = '2' + j_date.slice(0, 3) + '/' + j_date.slice(3, 5) + '/' + j_date.slice(5, 7);
				}
				if (l_date == 8) {
					pDate = j_date.slice(0, 4) + '/' + j_date.slice(4, 6) + '/' + j_date.slice(6, 8);
				}
			}
			if (l_date > 8) {
				pDate = ''
				return pDate;
			}
			if (CheckDate(pDate.slice(0, 4), pDate.slice(5, 7), pDate.slice(8, 10)) == false) {
				alert('入力された日付は存在しません');
				pDate = '';
				//エラー行へsetfocus
				objEvent.focus();
			}

			objEvent.value = pDate;
			return pDate;
		}
	}
	objEvent.value = pDate;
	return pDate;
}

/***********************************************************
日付チェック
***********************************************************/
function CheckDate(pYear, pMonth, pDay) {

	var nUruu = 0;
	var nEndDay = 0;
	if (isNaN(parseFloat(pYear)) == true
		 || isNaN(parseFloat(pMonth)) == true
		 || isNaN(parseFloat(pDay)) == true) {
		return (false);
	}
	if (parseFloat(pYear) != pYear
		 || parseFloat(pMonth) != pMonth
		 || parseFloat(pDay) != pDay) {
		return (false);
	}
	if (pYear < 1990) return (false);
	if (pYear <= 0) return (false);

	if (((pYear % 4 == 0) && (pYear % 100 != 0)) || (pYear % 400 == 0)) {
		nUruu = 1;
	}

	if (pMonth == 2) {
		nEndDay = 28 + nUruu;
	} else
		if (pMonth == 4 || pMonth == 6 || pMonth == 9 || pMonth == 11) {
			nEndDay = 30;
		} else
			if (pMonth == 1 || pMonth == 3 || pMonth == 5 || pMonth == 7
					|| pMonth == 8 || pMonth == 10 || pMonth == 12) {
				nEndDay = 31;
			} else {
				return (false);
			}

	if (1 > pDay || pDay > nEndDay) {
		return (false);
	}

	return (true);

}

/************************************************
	年月変換関数(新洋)
************************************************/
function Convert_Month() {
	//イベントが起こったオブジェクト
	var objEvent = event.srcElement;

	var today	= '00';
	var pDate	= objEvent.value;
	var pYear	= new Date();
	var pYear2	= pYear.getFullYear();
	var pMonth	= pYear.getMonth()+1;
	var pDay	= pYear.getDate();

	if(pDate.replace("/","").length > 6 ){
		alert('入力された月は存在しません');
		pDate = '';
	}

	if(	pMonth < 10 )	{	pMonth = '0' + pMonth	}
	if(	pDay < 10 )		{	pDay = '0' + pDay		}

	if(pDate != ''){
		if( pDate == today ){
			pDate = pYear2 + '/' + pMonth;
		}
		else
		{
			pDate = pDate + '01';
			j_date = pDate.replace('/','');
			j_date = j_date.replace('/','');
			l_date = j_date.length;

			for(i = 0; i < l_date; i++){
				if(j_date.charAt(i) < "0" || j_date.charAt(i) > "9"){
				pDate = ''
				}
			}
			if(l_date == 1 || l_date ==2){
				if (l_date == 1){
					pDate = '0' + pDate;
				}
				pDate = pYear2 + '/' + pMonth + '/' + pDate;

			}
			if(l_date == 3 || l_date ==4){
				if (l_date == 3){
					pDate = '0' + pDate
				}
				pDate = pYear2 + '/' + pDate.slice(0,2) + '/' + pDate.slice(2,4);
			}
			if(l_date >= 5){
				if (l_date == 5){
					pDate = '200' + j_date.slice(0,1) + '/' + j_date.slice(1,3) + '/' + j_date.slice(3,5) ;
				}
				if (l_date == 6){
					pDate = '20' + j_date.slice(0,2) + '/' + j_date.slice(2,4) + '/' + j_date.slice(4,6) ;
				}
				if (l_date == 7){
					pDate = '2' +  j_date.slice(0,3) + '/' + j_date.slice(3,5) + '/' + j_date.slice(5,7) ;
				}
				if (l_date == 8){
					pDate = j_date.slice(0,4) + '/' + j_date.slice(4,6) + '/' + j_date.slice(6,8) ;
				}
			}
			if(l_date > 8 ){
				pDate = ''
				return pDate;
			}
			if (CheckDate(pDate.slice(0,4),pDate.slice(5,7),pDate.slice(8,10)) == false){
				alert('入力された月は存在しません');
				pDate = '';
			}
			objEvent.value = pDate.slice(0,7);
			return pDate.slice(0,7);
		}
	}
	objEvent.value = pDate;
	return pDate;
}

/************************************************
時間変換関数
************************************************/
function Convert_Time() {
	//イベントが起こったオブジェクト
	var objEvent = event.srcElement;

	var toNow		= '00';
	var pTime		= objEvent.value;
	var pDate		= new Date();
	var pHours		= pDate.getHours();
	var pMinutes	= pDate.getMinutes();

	if(pTime.replace(":","").length > 4 ){
		alert('入力された時刻は存在しません');
		pTime = '';
	}

	if(	pHours < 10 )	{	pHours 		= '0' + pHours	}
	if(	pMinutes < 10 )	{	pMinutes 	= '0' + pMinutes	}

	if(pTime != ''){
		if( pTime == toNow ){
			pTime = pHours + ':' + pMinutes;
		}
		else{
			pTime = pTime.replace(':', '');
			pTime = pTime.replace('：', '');
			l_time = pTime.length;

			for(i = 0; i < l_time; i++){
				if(pTime.charAt(i) < "0" || pTime.charAt(i) > "9"){
					pTime = ''
				}
			}

			if(l_time == 1 || l_time ==2){
				if (l_time == 1){
					pTime = '0' + pTime;
				}
				pTime = pTime + ':00';
			}
			if(l_time == 3 || l_time ==4){
				if (l_time == 3){
					pTime = '0' + pTime
				}
				pTime = pTime.slice(0,2) + ':' + pTime.slice(2,4);
			}

			checkTime = pTime.match(/^([01]?[0-9]|2[0-3]):([0-5][0-9])$/);
			if(!checkTime){
				alert('入力された時刻は存在しません');
				pTime = '';
			}
		}
	}

	objEvent.value = pTime;
	return pTime;
}

/***********************************************************
指定された値からカンマを除く
***********************************************************/
function FormatNumber() {
	FormatNumberMain();
	return true;
}

function FormatNumberMain() {

	//イベントが起こったオブジェクト
	var objEvent = event.srcElement;

	var wk_buff1 = objEvent.value;
	var len_buff = wk_buff1.length;

	// カンマ削除
	while (wk_buff1.match(/[,| ]/) != null) wk_buff1 = wk_buff1.replace(/[,| ]/, '');
	objEvent.value = wk_buff1;

	return wk_buff1;

}

/***********************************************************
指定された値をカンマ編集する。
***********************************************************/
function KnmaDecimal(pInt,pDec) {
	return function(){
		var objEvent = event.srcElement;
		var num = "";
		var cnt = pInt - pDec;

		for(var i = 0; i < cnt; i = i+1){
			num = num + "9";
		}
		if(pDec > 0){
			num = num + ".";

			for(var i = 0; i < pDec; i = i+1){
				num = num + "9";
			}
		}

		if(Number(objEvent.value) <= Number(num)){
			FormatKnma(pDec);
		}
		return true;
	}
}

function FormatKnma0() {
	FormatKnma(0);
	return true;
}
function FormatKnma1() {
	FormatKnma(1);
	return true;
}
function FormatKnma2() {
	FormatKnma(2);
	return true;
}
function FormatKnma3() {
	FormatKnma(3);
	return true;
}
function FormatKnma4() {
	FormatKnma(4);
	return true;
}
function FormatKnma5() {
	FormatKnma(5);
	return true;
}
function FormatKnma6() {
	FormatKnma(6);
	return true;
}
function FormatKnma(arg) {

	//イベントが起こったオブジェクト
	var objEvent = event.srcElement;

	var par_buff = objEvent.value;
	var pos = 0;
	if(arg != "") pos = arg;

    var wk_buff = "";
    var wk_buff1 = "";
    var wk_buff2 = "";
    var ten_flg = false;
    var pos_len = "";
    var srch_str = "";
    var i = 0;
    var j = 0;

    // カンマを除く。
    par_buff = String(par_buff);
    var i = 0;
    wk_buff = FormatNumberMain(par_buff);

    // 数値チェック
    if (wk_buff == "") return par_buff;
    else if (isNaN(wk_buff) == true) return par_buff;

    // 指定された精度に数値を整える(Round)
    wk_buff = (Math.round(wk_buff * Math.pow(10, pos)) / Math.pow(10, pos)).toString();

    // 少数点ありかチェック
    if (wk_buff.indexOf('.') != -1) ten_flg = true;

    for (i = wk_buff.length - 1, j = 0; i >= 0; i--) {
        wk_buff1 = wk_buff1 + wk_buff.substring(i, i + 1);
        if (i == 0) break;

        // 少数点位置がくるまでカンマ編集しない
        if (ten_flg == false) {
            srch_str = wk_buff.substring(i - 1, i);
            if (srch_str.search(/\d/) != -1) {
                j++;
                if (j % 3 == 0) {
                    j = 0;
                    wk_buff1 = wk_buff1 + ',';
                }
            }
        }
        // 少数点位置がきた場合はこれ以降の値にカンマ編集する。
        else if (wk_buff.substring(i, i + 1) == '.') {
            ten_flg = false;
        }
    }

    // 指定された精度に数値を整える
    if (pos > 0) {
        var p_pos = wk_buff1.indexOf('.');
        if (p_pos == -1) {
            for (i = 0; i < pos; i++) pos_len = pos_len + "0";
            wk_buff1 = pos_len + "." + wk_buff1;
        }
        else {
            for (i = 0; i < pos - p_pos; i++) pos_len = pos_len + "0";
            wk_buff1 = pos_len + wk_buff1;
        }
    }
    wk_buff2 = "";
    for (i = wk_buff1.length - 1; i >= 0; i--) {
        wk_buff2 = wk_buff2 + wk_buff1.substring(i, i + 1);
    }
    objEvent.value = wk_buff2;

    return wk_buff2;
}

/***********************************************************
指定された値をカンマ編集する。2
***********************************************************/
function FormatKnma_a(arg,para) {

	var par_buff = para;

	var pos = 0;
	if(arg != "") pos = arg;

	var wk_buff = "";
	var wk_buff1 = "";
	var wk_buff2 = "";
	var ten_flg = false;
	var pos_len = "";
	var srch_str = "";
	var i = 0;
	var j = 0;

	par_buff = String(par_buff);
	var i = 0;
	wk_buff = par_buff;

	if (wk_buff == "") return par_buff;
	else if (isNaN(wk_buff) == true) return par_buff;

	wk_buff = (Math.round(wk_buff * Math.pow(10, pos)) / Math.pow(10, pos)).toString();

	if (wk_buff.indexOf('.') != -1) ten_flg = true;

	for (i = wk_buff.length - 1, j = 0; i >= 0; i--) {
	    wk_buff1 = wk_buff1 + wk_buff.substring(i, i + 1);
	    if (i == 0) break;

	    if (ten_flg == false) {
	        srch_str = wk_buff.substring(i - 1, i);
	        if (srch_str.search(/\d/) != -1) {
	            j++;
	            if (j % 3 == 0) {
	                j = 0;
	                wk_buff1 = wk_buff1 + ',';
	            }
	        }
	    }
	    else if (wk_buff.substring(i, i + 1) == '.') {
	        ten_flg = false;
	    }
	}

	if (pos > 0) {
	    var p_pos = wk_buff1.indexOf('.');
	    if (p_pos == -1) {
	        for (i = 0; i < pos; i++) pos_len = pos_len + "0";
	        wk_buff1 = pos_len + "." + wk_buff1;
	    }
	    else {
	        for (i = 0; i < pos - p_pos; i++) pos_len = pos_len + "0";
	        wk_buff1 = pos_len + wk_buff1;
	    }
	}
	wk_buff2 = "";
	for (i = wk_buff1.length - 1; i >= 0; i--) {
	    wk_buff2 = wk_buff2 + wk_buff1.substring(i, i + 1);
	}

	return wk_buff2;
}

/***********************************************************
指定された値を全選択する。
***********************************************************/
function AllSelText() {
	//イベントが起こったオブジェクト
	var objEvent = event.srcElement;

	objEvent.select();
	return true;
}

/***********************************************************
メニューリンク
***********************************************************/
function MenuLink(disp){
	// パラメータの取得
	var param		= disp.getArgs();
	var contextPath	= param[0];
	now	=	new Date();  // キャッシュを使用しないようにする為にユニークになるパラメータを付加する

	if (contextPath != "") {
		window.open("/" + contextPath + "/_link.do?p=" + now.getTime(), "_self", "");
	} else {
		alert("エラー：パラメータの指定に誤りがあります！");
	}
	return true;
}
/***********************************************************
画面表示
***********************************************************/
function DispWindow(disp){
	// パラメータの取得
	var param		= disp.getArgs();
	var contextPath	= param[0];
	var ioName		= param[1];
	//var param1		= param[2];
	now	=	new Date();  // キャッシュを使用しないようにする為にユニークになるパラメータを付加する
	var param1		= now.getTime();

	if (contextPath != "") {
		//window.open("/" + contextPath + "/_link.do?i=" + ioName + "&p=" + param1, "_blank", "");
		window.open("/" + contextPath + "/_link.do?i=" + ioName + "&p=" + param1, "_self", "");
	} else {
		alert("エラー：パラメータの指定に誤りがあります！");
	}
	return true;
}
/***********************************************************
BackSpaceキー押下防止
***********************************************************/
//キー押下時
/*
window.document.onkeydown=onKeyDown;

//BackSpaceキー押下防止
function onKeyDown(e) {
	
	// ファンクションキーを制御する
	// 制限を掛けたくない場合は対象から外す
	if(event.keyCode == 112 	// F1キーの制御
		|| event.keyCode == 113 // F2キーの制御
		|| event.keyCode == 114 // F3キーの制御
		|| event.keyCode == 115 // F4キーの制御
		|| event.keyCode == 116 // F5キーの制御
		|| event.keyCode == 117 // F6キーの制御
		|| event.keyCode == 118 // F7キーの制御
		|| event.keyCode == 119 // F8キーの制御
		|| event.keyCode == 120 // F9キーの制御
		|| event.keyCode == 121 // F10キーの制御
		|| event.keyCode == 122 // F11キーの制御
		|| event.keyCode == 123 // F12キーの制御
		)
	{
		event.keyCode = null;
		return false;
	}
	*/
	/*
	//ALT＋←無効
	if( event.keyCode == 0x25 && event.altKey == true ) {
		//alert("ALT＋←は無効");
		return false ;
	}
	
	//テキストボックス、パスワードボックスは許可
	for (i = 0; i < document.all.tags("INPUT").length; i++) {
		if (document.all.tags("INPUT")(i).name == window.event.srcElement.name &&
			(document.all.tags("INPUT")(i).type == "text" || document.all.tags("INPUT")(i).type == "password") &&
			document.all.tags("INPUT")(i).readOnly == false){
			return true;
		}
	}
	//テキストエリアは許可
	for (i = 0; i < document.all.tags("TEXTAREA").length; i++) {
		if (document.all.tags("TEXTAREA")(i).name == window.event.srcElement.name &&
			document.all.tags("TEXTAREA")(i).readOnly == false){
			return true;
		}
	}
	//BackSpace無効
	if( event.keyCode == 8 ) {
		//alert("BackSpaseは無効");
		return false ;
	}
}
*/
/*****************************************************
	帳票出力処理
*****************************************************/
function print(){

	// 帳票出力フラグ=1の場合、帳票印刷処理を実行する
	var printFlg = disp.get("io_print_flg");
	var printPara  = disp.get("io_print_para");

	var printName = disp.get("io_print_name");

	//alert(printFlg);

	if(printFlg == 1){
		// 帳票出力処理
		//▼▼▼ No.02 2017/09/29 TAKAGI
		//var param = "PARA1:" + printPara + ";";
		var param = printPara + ";";
		//▲▲▲ No.02 2017/09/29 TAKAGI
		//▼▼▼ No.01 2017/11/28 TANAKA
		//PrintReport(printName,param,"_blank");
		if(printName.indexOf("Excel") >= 1){
			PrintReport(printName,param,"window");
		}else{
			PrintReport(printName,param,"_blank");
		}
		//▲▲▲ No.01 2017/11/28 TANAKA
	}

	//alert(printPara);

	return true;
}

function PrintReport(repNm, param, win){

	//disp.set("w_print_flg","0");

	var refresh = disp.getElement("a_refresh");
	refresh.click();

	//var url = "http://ASP-SRV/NextReport/ReportPage.aspx?DbId=NEXT&OutType=PRE&RepName="+ repNm +"&RepPara=" + param;
	//▼▼▼ No.01 2017/09/07 TAKAGI
	//var url = "http://NEXT-SRV/StepsReport/ReportPage.aspx?DbId=steps&OutType=PRE&RepName="+ repNm +"&RepPara=" + param;
	var url = repNm + param;
	//▲▲▲ No.01 2017/09/07 TAKAGI
	//var url = "http://NEXT-SRV/NextReport/ReportPage.aspx?DbId=NEXT_SY&OutType=PRE&RepName="+ repNm +"&RepPara=" + param;
	//var url = "http://NEXT-SRV/NextReport-0706/ReportPage.aspx?DbId=NEXT-SY&OutType=PRE&RepName="+ repNm +"&RepPara=" + param;
	//▼▼▼ No.01 2017/11/09 TANAKA
	//window.open(url, win, "aaa");
	window.open(url, win, "toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes,left=700,top=400,width=600,height=200");
	//▲▲▲ No.01 2017/11/09 TANAKA
	return true;

}

/*****************************************************
	ダウンロード処理
*****************************************************/
function download(){

	var dwn_flg		= disp.get("io_dwn_flg");
	var dwn_Path 	= disp.get("io_dwn_path");

	if(dwn_flg == 1){
		OpenFile(dwn_Path);
	}

	return true;
}

function OpenFile(pPath){

	var refresh = disp.getElement("a_refresh");
	refresh.click();

	if(pPath != ""){
		var path = "file://" + pPath
		//window.location.href = "file:///" + pPath;
		window.open(path);
	}else{
		alert("ファイルが存在しません。");
		return false;
	}

	return true;
}
/****************************************************
 	サジェスト　ダブルクリック不具合対応
****************************************************/
clearSuggestData = function(suggestDiv, iframeDiv) {
	iframeDiv.innerHTML = "";

	disp._suggestindex = -1;
	disp._mouseSelectedIndex = -1;
	if (!_suggestObserver) {
		disp._suggest_trueValue = "";
		disp._suggest_OldValue = "";
	}
    _suggestParentDivMouseOver = false;
    _suggestChildDivOver = false;
    _suggestBlur = false;
}
/****************************************************
	チェックボックス一括ONOFF
****************************************************/
function setAllCheck(disp){
	var param 	= disp.getArgs();
	var actnm 	= param[0];	//アクションボタン項目コード
	var lblnm1 	= param[1];	//アクションボタン実行前ラベル
	var lblnm2 	= param[2];	//アクションボタン実行後ラベル
	var rowCnt 	= disp.get_g_check_count();
	var elem 	= disp.getElement(actnm);

	if(elem.value == lblnm1){
		elem.value = lblnm2;
		var inp1 = "1";
	}else{
		elem.value = lblnm1;
		var inp1 = "0";
	}

	for( i=0; i<rowCnt; i++ ) {
		disp.setCur_index(i);
		disp.set("dio_check",inp1)
	}
	return true;

}
/***********************************************************
レベル１アクションボタン実行時、レベル２チェックボックスが未選択の場合、
エラーメッセージを表示する。
（レベル２チェックボックス未選択チェック）
　pName：チェックボックスの入出力項目CD
***********************************************************/
function ChkSelectVal(pName){
	return function(){
		var chkcnt = 0;		//選択レコード数
		var rowCnt = disp.get_g_check_count();

		for( i=0; i<rowCnt; i++ ) {
			disp.setCur_index(i);
			var chkval = disp.get(pName);

			if(chkval == "1"){
				chkcnt = chkcnt + 1;
			}
		}
		//選択レコード数が０の場合
		if(chkcnt == 0){
			alert("対象データを選択してください");
			return false;
		}

		return true;
	}
}

/***********************************************************
 * 当月月初取得
***********************************************************/
function getFirstDayOfMonth(dt) {

    var date = new Date(dt.getFullYear(),dt.getMonth() + 1, 0);
    var year = date.getFullYear();
	var month = date.getMonth() + 1;

	if ( month < 10 ) {
		month = '0' + month;
	}

    var FirstDay = year + '/' + month + '/01'

    return FirstDay;
}

/***********************************************************
 * 当月月末取得
***********************************************************/
/*function getLastDayOfMonth(dt) {

    var date = new Date(dt.getFullYear(),dt.getMonth() + 1, 0);
    var year = date.getFullYear();
	var month = date.getMonth() + 1;
	var day = date.getDate();
	if ( month < 10 ) {
		month = '0' + month;
	}
	if ( day < 10 ) {
	day = '0' + day;
	}

    var LastDay = year + '/' + month + '/' + day

    return LastDay;
}*/
/***********************************************************
 * カンマ除去
***********************************************************/

function kanmaRemoval(wk_buff1) {

	// カンマ除去
	while (wk_buff1.match(/[,| ]/) != null) wk_buff1 = wk_buff1.replace(/[,| ]/, '');

	return wk_buff1;
}



function focusON(){

	var curEvent = event.target;
	curEvent.select();

	return true;
}

function _delayFocus() {
	var elements = document.querySelectorAll("input[name^=action_\\[0\\]]");
	if (!elements) {
		return;
	}
	if (elements.length) {
		elements = elements[0];
	} else {
		return;
	}

	var count = 0;
	var watch = setInterval(function(){
		// アクションが表示されるまで待つ
		var cs = getComputedStyle(elements, '');
		if (cs.visibility != "hidden") {
			setCursor();
			count = 999; // 必ずループを抜けるような値をセットする。
		}
		if (count > 100) {
			clearInterval(watch);
		}
		count++;
	}, 10);
}