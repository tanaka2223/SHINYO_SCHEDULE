addLoadEvent(selectAll);

function selectAll(){
	addEventHandler(disp.getElement("asset_no_in"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("asset_name_in"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("purchase_date_in"),"onfocus",AllSelText);
	addEventHandler(disp.getElement("memo_in"),"onfocus",AllSelText);
	$('*[name$="_out_str"]:not(*[name$="_manufacturer_out_str"])').on("focus",AllSelText);
	return true;
};

var pc_no = disp.getElement("pc_no_out");
var add_button = disp.getElement("add");
var update_button = disp.getElement("update");
/*登録/更新ボタンの非活性処理(画面描画時)*/
//セレクタを使ってidが_inで終わるものにblurイベント付与
window.addEventListener('load', function() {
	//登録項目のいずれかに値が入っている時に登録活性
	if($('*[id$="_in"]')[1].value == "" && $('*[id$="_in"]')[3].value == "" &&
		$('*[id$="_in"]')[5].value == "" && $('*[id$="_in"]')[7].value == "" &&
		$('*[id$="_in"]')[9].value == ""){
		add_button.disabled = true;
	};
	
	//紐づいているPC情報が存在しない場合に更新ボタン非活性
	if(pc_no.value == ""){
		update_button.disabled = true;
	};
});

/*登録/更新ボタンの活性/非活性処理(登録項目の変更時)*/
$('*[id$="_in"]').change(function() {
	if(!($('*[id$="_in"]')[1].value == "" && $('*[id$="_in"]')[3].value == "" &&
		$('*[id$="_in"]')[5].value == "" && $('*[id$="_in"]')[7].value == "" &&
		$('*[id$="_in"]')[9].value == "")){
		add_button.disabled = false;
	}else{
		add_button.disabled = true;
	};
	
	if(pc_no.value != ""){
		update_button.disabled = false;
	}else{
		update_button.disabled = true;
	};
});

/*一覧の行数取得と購入日のフォームに入力補助の追加*/
window.addEventListener('load', function() {
	var row;
	var purchase_date_list = [];
	//一覧の要素取得
	var group = document.getElementById("TH_g_unnamed_8");
	//一覧から行数取得（デフォルトで行数+1なので引いておく）
	row = group.rows.length - 1;
	
	//登録の購入日にも入力補助追加
	inputDate(document.getElementById("sidpurchase_date_in"));
	//行数分だけ一覧の購入日の要素を配列に格納
	for(var i = 0; i < row; i++){
		//配列に一覧フォームのElementオブジェクト追加
		purchase_date_list.push
			(document.getElementById("g_unnamed_8[" + i + "].sidpurchase_date_out"));
		//一覧フォームに入力補助追加
		inputDate(purchase_date_list[i]);
	};
});

/*Elementに関数追加
@param:target	Elementオブジェクト*/
function inputDate(target){
	//購入日のblurイベント時の呼び出し。他の処理を追加する際はここに追加。
	//先にWPの日付形式チェックが入りalertが実行されるので、キャプチャリングフェーズにイベントを発火させるために第三引数にtrueを設定
	target.addEventListener('blur',DateConvert,true);
};