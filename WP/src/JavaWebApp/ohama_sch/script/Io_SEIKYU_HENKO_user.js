addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("ii_no"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("bill_to"),"onfocus",AllSelText);
	return true;
};
