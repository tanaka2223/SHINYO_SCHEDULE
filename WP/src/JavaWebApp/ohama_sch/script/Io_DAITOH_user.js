addLoadEvent(load);
addLoadEvent(exp);

const data = document.getElementById("siddata");
function load(){
	addEventHandler(disp.getElement("data"),"onfocus",AllSelText);
	$('*[id^="siditem"]').on("focus",AllSelText);
	data.addEventListener('blur',DateConvert,true);
	return true;
};

function exp(){
	const export_flg = document.getElementById("sidexport_flg");
	const department = document.getElementById("siddepartment");
	//itemŠi”[—p”z—ñ
	const items = [];
	let item_id = "";
	//item‚ð”z—ñ‚ÉŠi”[
	for(let i = 0;i<5;i++){
		//item1~item5‚Ü‚Å‚Å‹ó‚Å‚È‚¢‚à‚Ì‚¾‚¯items‚ÉŠi”[
		item_id = "siditem" + (i + 1);
		if(document.getElementById(item_id).value != ""){
			items.push(document.getElementById(item_id).value);
		};
	};
	//url‚ÌƒNƒGƒŠƒpƒ‰ƒ[ƒ^(key2)‚Éitem‚ðŠi”[‚µ‚½”z—ñ‚ð’Ç‰Á
	let key2_str = "&key2="@+ items;
	if(export_flg.value == "1"){
		window.open(getContextPath() + "/servlet/daitoh_exp_servlet.do?key1=" 
			+ data.value + key2_str + "&key3=" + department.value, "blank");
	};
	return true;
};