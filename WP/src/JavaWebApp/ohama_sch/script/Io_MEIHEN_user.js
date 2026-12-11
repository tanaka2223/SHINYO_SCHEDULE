addLoadEvent(selectAll);
addLoadEvent(exp);

function selectAll(){
	addEventHandler(disp.getElement("meihen_no"),"onfocus",AllSelText);
	return true;
};

function exp(){
	const meihen_no = document.getElementById("sidmeihen_no");
	//正規表現にマッチしない場合servletを呼ばない
	if(meihen_no.value.match(/^[A-Z]{3}-([0-9]{2}-){2}[0-9]{3}$/) != null){
			window.open(getContextPath() + "/servlet/meihen_exp_servlet.do?key1=" + meihen_no.value, "blank");
	};
	return true;
};