function btnClick() {
    let id = document.getElementById("txt_id").value;
    let pw = document.getElementById("txt_pw").value;

    if (!id) {
      alert("아이디를 입력해주세요.");
    } else if (!pw) {
      alert("패스워드를 입력해주세요.");
    } else {
alert(`${id}로그인 성공`);
    }
    console.log(id, pw);
  }