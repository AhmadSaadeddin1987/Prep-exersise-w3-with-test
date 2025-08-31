const { modules, students, mentors, classes } = require("./hyf.js");

const possibleMentorsForModule = (moduleName) => {
  return mentors
    .filter(mentor => mentor.canTeach.includes(moduleName))
    .map(mentor => mentor.name);
};

console.log("Possible mentors for 'using-apis':", possibleMentorsForModule("using-apis"));

const findMentorForModule = (moduleName) => {
  const possibleMentors = possibleMentorsForModule(moduleName);
  if (possibleMentors.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * possibleMentors.length);
  return possibleMentors[randomIndex];
};

console.log("Random mentor for 'javascript':", findMentorForModule("javascript"));

module.exports = { possibleMentorsForModule, findMentorForModule };