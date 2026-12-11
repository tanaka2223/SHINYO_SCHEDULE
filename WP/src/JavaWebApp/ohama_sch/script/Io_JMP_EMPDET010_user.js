addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("emp_name_sei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_mei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_kana_sei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_kana_mei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("d_memo"),"onfocus",AllSelText);
	return true;
};