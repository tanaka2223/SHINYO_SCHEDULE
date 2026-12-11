addLoadEvent(selectAll);
addLoadEvent(exp);

function selectAll(){
	addEventHandler(disp.getElement("emp_no_in"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_in"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_kana_in"),"onfocus",AllSelText);
	return true;
};

//エンター押下時に検索ボタンのクリックイベント発火
const click = new Event('click');
window.addEventListener('keypress', (e) => {
	if(e.key === 'Enter'){
        const target = disp.getElement("search");
		target.dispatchEvent(click);
    }
});

function exp(){
	const exp_flg = document.getElementById("sidexport_flg");
	if(exp_flg.value != ""){
		//javaファイル呼び出し
		window.open(getContextPath() + "/servlet/single_emp_exp_servlet.do?key1=" + exp_flg.value, "blank");
	};
	return true;
};

