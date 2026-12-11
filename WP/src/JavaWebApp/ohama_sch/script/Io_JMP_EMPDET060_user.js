addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("phone_number_s"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("memo_s"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("phone_number_t"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("memo_t"),"onfocus",AllSelText);
	return true;
};