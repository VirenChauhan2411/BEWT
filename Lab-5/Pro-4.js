// Write a program that parses the given URL, Print protocol, hostname, pathname,
// and query parameters separately.

const url1 = require('url');

const url = new URL('https://darshanums.in/StudentPanel/LMS/LMS_Content_SubjectWiseContentList.aspx?SubjectID=_jIqYvXLL74PPpXRRh-bsO56QTZZJaZHRGPZi7zwyliPoFt1AuXmZKup4FYV5feD&AcademicSessionID=S5aChp0HGGhKCG_P_VkL4-qtlCH3qd0-5CB-dJ0MshmFj1wPI3tdP8OsXKIDeZF4&Semester=WhfYk2TExiglvVBdkb0RtkqY2A8oovFDWeC6yq6iqJuE1lxlvNs2Fqv-sb6_xrpD&DivisionID=2yt-CVVVNRX7StmcbaauAtEhl7mSb4JijXW8MvGvJRkl81xrn2kEpokw_8LMVdsL');

console.log("Protocol:", url.protocol);
console.log("Hostname:", url.hostname);
console.log("Pathname:", url.pathname);

console.log("Query Parameters:");
url.searchParams.forEach((n, key) => {
    console.log(key + ":", n);
});