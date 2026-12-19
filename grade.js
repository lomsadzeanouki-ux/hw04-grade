// ქულის შეფასება 0-დან 100-მდე

function printGrade(score) {
  let grade;

  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  const status = score >= 51 ? "passed" : "not passed";

  let message;
  switch (grade) {
    case "A":
      message = "შესანიშნავი შედეგია";
      break;
    case "B":
      message = "ძალიან კარგია";
      break;
    case "C":
      message = "კარგია";
      break;
    case "D":
      message = "დამაკმაყოფილებელია";
      break;
    case "E":
      message = "მინიმალური გამსვლელი";
      break;
    case "F":
      message = "ვერ ჩააბარე";
      break;
    default:
      message = "უცნობი შეფასება";
      break;
  }

  console.log(score, grade, status, message);
}

printGrade(0);
printGrade(50);
printGrade(51);
printGrade(91);
printGrade(100);