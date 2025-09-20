// let marks = 70;

// if (marks >= 90) {
//    console.log("Grade: A+");
// } else if (marks >= 80) {
//    console.log("Grade: A");
// } else if (marks >= 70) {
//    console.log("Grade: B")
// } else if (marks >= 60) {
//    console.log("Grade: C")
// } else if (marks >= 50) {
//    console.log("Grade: D")
// } else {
//    console.log("Grade: Fail");
// }

function findGrades(M) {
   let grade;
   switch (true) {
      case (M <= 10):
         grade = "E";
         break;
      case (M <= 20):
         grade = "D";
         break;
      case (M <= 30):
         grade = "C";
         break;
      case (M <= 40):
         grade = "B";
         break;
      case (M <= 50):
         grade = "A";
         break;
      default:
         grade = "Invalid Marks";
   }
   console.log(grade);
}
findGrades(50)

function getValue (C) {
   let result;
   switch (C) {
      case 'P':
      case 'p':
         result = "PrepBytes";
         break;
      case 'Z':
      case 'z':
         result = "Zenith";
         break;
      case 'E':
      case 'e':
         result = "Expert Coder";
         break;
      case 'D':
      case 'd':
         result = "Data Structure";
         break;
      default:
         result = "Invalid Character";
   }
   console.log(result);
}
getValue('e')


function Triangle_Check(A, B, C) {
   if (A < 90 && B < 90 && C < 90) {
      console.log("Acute");
   } else if (A > 90 || B > 90 || C > 90) {
      console.log("Obtuse");
      
   } else {
      console.log("Right angle");
      
   }
}
Triangle_Check(60, 60, 60);


function find2ndSmallest(X, Y, Z) {
   let arr = [X, Y, Z];
   arr.sort((a, b) => a - b);
   console.log(arr[1]);
}
find2ndSmallest(2, 9, 23);

function Max_out_of_three(A, B, C) {
   if (A === B && B===C) {
      console.log(-1);
   } else {
   let maxNum = (A > B) ? ((A > C) ? A :C) : ((B > C) ? B : C);
   console.log(maxNum);
}
} 
Max_out_of_three(10, 20, 30);