addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("serial_no"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("old_serial_no"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("memo_in"),"onfocus",AllSelText);
	return true;
};