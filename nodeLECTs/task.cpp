#include <iostream>
using namespace std;
#include <cmath>
#include <string>



// void math (){
//      string s;
//     cout << "enter the char: ", cin >> s;
//     if (s=="a")     
//     {
//         cout << "+";
//     } else if (s=="b")
//     {
//         cout<< "-";
//     } else if (s=="c")
//     {
//         cout<< "*";
//     } else if (s=="d")
//     {
//         cout<< "/";
//     }else {
//         cout << "your input is invaild";
//     };
// };

// you can make it with switch also
// myslotion
// int sum1(int x,int y){
     
//     cout << x+y;
//     return 0;
// }
// int sum2(int x,int y){
     
//     return x-y;
// }
int math (int z, int n, char operat){
    int res;
    switch (operat)          
    {
    case '+': res=z+n;
        break;
    case '-':res=z-n;
        break;
    case '*':res=z*n;
        break;
    case '/':res=z/n;
        break;
   default: 
    cout << "invaild";
  }
  return res;
};
int sum(int o, int f, char cas){
     int result;
    switch (cas)          
    {
    case 'a':result= math(o,f,'+');
        break;
    case 'b':result= math(o,f,'-');
        break;
    case 'c':result= math(o,f,'*');
        break;
    case 'd':result= math(o,f,'/');
        break;
   default: 
    cout << "invaild";
  }
  return result;
}




// int main(){
    
//     math('a');

int main(){
    char casee;
    int x, y;
cout << "entre the equation: ", cin >> casee;
cout << "entre x value: ", cin >> x;
cout << "entre y value: ", cin >> y;
cout <<endl << "result is: " << sum(x,y,casee);
// cout << endl << "result: " << select_operator(input, x, y);




 return 0;
};








// int calc( int x, int y , char sign){
// int res;
// switch(sign){
// case '+':res = x+y;break;
// case '-':res = x-y;break;
// case '*':res = x*y;break;
// case '/':res = x/y;break;
// }
// return res;
// }
// int select_operator(char input, int x, int y){
// int r;
// switch(input){
// case 'a': r = calc(x,y,'+');break;
// case 'b': r = calc(x,y,'-');break;
// case 'c': r = calc(x,y,'*');break;
// case 'd': r = calc(x,y,'/');break;
// default: cout << "invalid input.";
// };
// return r;
// }
// في الماين
// char input;
// int x, y;
// cout << "enter input: " , cin >> input;
// cout << endl << "enter x value: ", cin >> x;
// cout << endl << "enter y value: ", cin >> y;
// cout << endl << "result: " << select_operator(input, x, y);












// strt func
// int claculator(int x,int y,char sign){
//     switch(sign){
//         case '+': return x+y;
//         case '-': return x-y;
//         case '*': return x*y;
//         case '/': return x/y;
//     }
// }
// end func

//  int num1;
//     int num2;
//     string calc;
//     cout << "num1: ", cin >> num1;
//     cout << "num2: ", cin>> num2;
//     cout << "what calc type you need: ", cin >> calc;
//     if (calc == "p" || calc == "P")
//     {
//         cout << num1 + num2;
//     } else if (calc == "m" || calc == "M")
//     {
//         cout << num1 - num2;
//     }else if (calc == "v"|| calc =="V")
//     {
//         cout<< num1*num2;
//     }else if (calc == "d"|| calc =="D" )
//     {
//         cout << num1/num2;
//     } else {
//         cout<< "some of the inputs are wrong ";
//     }



    // int x ,y;
    // char sign;
    // cout << "enter first num: " , cin >> x;
    // cout << "enter second num: " , cin >> y;
    // cout << "enter operator sign: " , cin >> sign;
    // cout << claculator(x,y,sign) ;
    
    // int x,y, z;
    // cin >> x;
    // cin >> y;
    // cin >> z;
            
    // int max = (x>y? (x>z? x:z):(y>z? y: z));
    // int min = (x<y? (x<z? x:z):(y<z? y: z));
    // cout << "max num: "<<  max << endl;
    // cout << "min num: " << min << endl;


    // int x;
    // cout << "how many apple do you have?", cin >> x;
    // int dozens = x/12;
    // int left = x%12;
    //     cout << "dozens: "<< dozens << endl << "extra: "<< left << endl;





    // string s;
    // cout << "entre phrase: ", cin >> s;
    // int res=0;
    // for (int i = 0; i < s.length(); i++)
    // {
    //     if (s[i]>='0' && s[i]<='9')
    //     {
    //         res +=1;
    //     }
        
    // }
    // cout << "the digits number is: " << res






//  things from sheet 3 moved to here for cleanning the sheet and the code 

// 1- the first


// int add ( ) {

//         int a, b;
//         cin >> a>>b;
//         cout << a + b;
//         return (a+b);
//     };

// int power (int a, int b)
// {
//     //  int a, b;
//     // cin>> a >> b;
//     int result =1;
//     // مكان عشان تخزن فيه الفيمة
//     for (int i=1; i <=b; i++)
//     // هلف عدد مرات البي 
//     {
//     result = result * a;

//     };
//     return result;
// }
// void strloop (string strL, int L)
// {
//     for (int i = 0; i < L; i++)
//     {
//         cout<< strL[i]<< " ";
//     };
    
// };


// for (int j = 1; j <= 5; j++)
    // {
    //     /* code */
    
    
    // for (int i = 1; i <= 5; i++)
    // {
    //     if (j >= i )
    //     {
    //         cout<< "*";
    //     } else {
    //         cout << " ";
    //     }
        
    // };
    // cout << endl;
    // for (int i = 1; i <= 5; i++)
    // {
    //     cout << "*";
    // };
    // };
//    int r = add() + add();
//    cout << r;
    
//    cout<< power(5,5);

// 2- the second 


// end task 


// # include using namespace std;

// string convert_to_letters(string phrase){
    // string store = "";
    // string num_list[10] = {"zero","one","two","three","four","five","six","seven","eight","nine"};
    // for(int i =0;i<=phrase.length();i++){
        // if (phrase[i] >= '0' && phrase[i] <='9'){
            // cout << phrase[i]-'0' << endl;
            // store += num_list[phrase[i] - '0'];
            // }
            // else{
                // store += phrase[i];
                // }
                // }
                // return store;
                // }
                
                // int main(){
                    // string phrase = "I have 4 Networking books, 6 Database books, and 2 Programming books.";
                    // cout << convert_to_letters(phrase);
                    // return 0;
                    // }





                    // 4
                    // 


                     // halfstar();
    // int input;
    // cin >> input;
    // for (int i = 0; i < input; i++)
    // {

    //     for (int j = 0; j<input; j++){

    //         cout << "*"<< endl;
    //     }
    // }



    // 5


    // 4- half stars 5 
    
// void halfstar(){
//      for (int j = 1; j <= 5; j++)
//     {
//     for (int i = 1; i <= 5; i++)
//     {
//         if (j >= i )
//         {
//             cout<< "*";
//         } else {
//             cout << " ";
//         }
        
//     };
//     cout << endl;
// };

// for (int j = 1; j <= 5; j++){
    
//     for (int l = 5-1; l >= 1; l--){
//         if (j <= l )
//       {
//           cout<< "*";
//       } else {
//           cout << " ";
//       }
//     };
//         cout << endl;
//      }
// }












