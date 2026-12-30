    const path = require("path");

const path1 = '//folder//subfolder////file.txt'
const path2 = 'users\arjun\documents\project'


if(path.isAbsolute(path2))
{
    console.log("==== Path is abasolute ====");
}
else{
    console.log("===== Path is Relative =====")
}

