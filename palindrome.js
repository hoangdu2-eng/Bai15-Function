// let arr = prompt("Enter your txt: ");
        function isPalindrome(txt){
            let first = 0;
            let last = txt.length -1;
            let count = 0;
            while (first < last){
                if(txt[first]==txt[last]){
                    count++;
                }
                first++;
                last--;
            }
            return (count == txt.length/2 || count == (txt.length-1)/2)
        }

        function isPalindrome2(txt){
            let first = 0;
            let last = txt.length -1;
            while (first < last){
                if(txt[first]!==txt[last]){
                    return false;
                }
                first++;
                last--;
            }
            return true;
        }

        console.log(isPalindrome2("abba"))
