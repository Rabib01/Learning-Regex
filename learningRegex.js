const reg1 = /[0-9]+/g;
const pat1 = "12571549684";
console.log(reg1.test(pat1));

const reg2 = /[0-9]{11}/g;
const pat2 = "01335975321";
// not my fucking number - fuck you hackers !

{
  /**
   * [a-z]{5}
   * [a-z]{5,8}
   * [0-9]{11}
   * [0-9]{5,8}
   * [0-9]{5,}
   */
}

{
  /** metacharacters https://www.youtube.com/watch?v=MwzIRleH47o&list=PL4cUxeGkcC9g6m_6Sld9Q4jzqdqHd2HiD&index=6
   * \d any digit numbers same as [0-9]
   * \w matches any word character (matches a-z, A-Z, 0-9, underscores "_ {only}")
   * \s matches white spaces such as space character and tab character
   * \t matches tab only
   *
   * \d [0, 0123123123] ok
   * \d{,5} does not fucking work as it does not support max only
   * \d{5,} works and means at least 5
   * \d{,5} - \d{0,5} now it works
   * \d{0,5} - [12312311111231231123] - 5 matches
   * /\d{0-5}\w/g - [123453 1123123  12345ao 123456 12345qwert]
   * was getting wierd results here because of min and max - If I wanted only something that were 3 characters
   * just use {3}
   * \d{3} only matches for 3 digits like 123 123 5126
   *
   * \w
   * a ab abcd AQEWA 0991842 _ {@ does not fucking match}
   * \d{3}\s\w{5} [89d hello] does not fucking match [123 ninja] marches
   *
   *
   */
}

{
  /**
   * special characters https://www.youtube.com/watch?v=ae38f8ZWObI&list=PL4cUxeGkcC9g6m_6Sld9Q4jzqdqHd2HiD&index=7
   *
   * \ escape cahracter
   * + one or more quantifiers - not optinional - must have 1
   * [] character set1
   * [^] negate symbol of character set - dont want these characters to appear after ^
   *
   * ? Zero or 1 quantifier bur (makes the 1 preceding optional) - not like + - the one appearing previously can be optional
   * . Any character whatsoever sxcept the new line
   * * zero or more quantifier (a bit like +)
   *
   * he?llo?
   * hello
   * hell
   * hll
   * hllo
   * o - does not match
   * also in character sets
   * a[a-z]? a aa matches 123 does not match
   *
   * car.
   * cara car card cart matches - anything except a new line
   * .+ 0asasasd123123sdas[]]]asdafq_++ASD@#!@#!@#% - 1 match
   *
   * a[a-z]* 0 or 1 quaantifier as many times as you want
   * asasdasdqweqaaadasdasdasd matches
   * sererssdserefrbd does not match
   * asdfgdfdxcaasd123123 but only till the point before 1 starts
   *
   * $ - end of string
   * a[a-z]*$  as matches asdasdasd matches asdasdasdqedqasdc123 does not match  asasdasdqweqaaadasdasdasdsererssdserefrbdasdfgdfdxcaas123123 does not match
   */
}
