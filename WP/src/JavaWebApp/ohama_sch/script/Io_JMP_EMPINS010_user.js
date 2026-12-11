addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("emp_no"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_sei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_mei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_kana_sei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("emp_name_kana_mei"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("memo"),"onfocus",AllSelText);
	return true;
};
