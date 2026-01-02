// //##########   Assignment 2   ##########

// //                   *******    number-1    *******

// function logPath(){
//   console.log({ File: __filename, Dir: __dirname });
// }
// logPath();

// // ##################################################################

// //                   *******    number-2    *******
// const path = require("path");
// const getFileName = p => path.basename(p);

// // ##################################################################

// //                   *******    number-3    *******

// const buildPath = o => require("path").format(o);

// // ##################################################################
// //                   *******    number-4    *******
// const getExt = p => require("path").extname(p);

// // ##################################################################
// //                   *******    number-5    *******
// const parseNameExt = p => {
//   const { name, ext } = require("path").parse(p);
//   return { Name: name, Ext: ext };
// };

// // ##################################################################
// //                   *******    number-6    *******

// const isAbs = p => require("path").isAbsolute(p);


// // ##################################################################
// //                   *******    number-7    *******
// const joinSeg = (...s) => require("path").join(...s);


// // ##################################################################
// //                   *******    number-8    *******

// const resolvePath = p => require("path").resolve(p);

// // ##################################################################
// //                   *******    number-9    *******
// const joinTwo = (a,b) => require("path").join(a,b);


// // ##################################################################
// //                   *******    number-10    *******
// const fs = require("fs");
// const delFile = p => fs.unlink(p,()=>console.log(p.split('/').pop()+" is deleted."));


// // ##################################################################
// //                   *******    number-11    *******

// const fs = require("fs");
// const mkFolder = p => (fs.mkdirSync(p,{recursive:true}),"Success");

// // ##################################################################
// //                   *******    number-12    *******
// const EventEmitter = require("events");
// const e = new EventEmitter();
// e.on("start",()=>console.log("Welcome event triggered!"));

// // ##################################################################
// //                   *******    number-13    *******

// e.emit("login","Ahmed");
// e.on("login",u=>console.log("User logged in: "+u));


// // ##################################################################
// //                   *******    number-14    *******

// const readSync = p => console.log("the file content =>", fs.readFileSync(p,"utf8"));


// // ##################################################################
// //                   *******    number-15    *******
// const writeAsync = (p,c) => fs.writeFile(p,c,()=>{});

// // ##################################################################
// //                   *******    number-16    *******
// const dirExists = p => require("fs").existsSync(p);

// // ##################################################################
// //                   *******    number-17    *******
// const osInfo = () => ({Platform: require("os").platform(), Arch: require("os").arch()});

// // ##################################################################
