import https from 'https';
https.get('https://raw.githubusercontent.com/jakegut/resume/master/resume.tex', (res) => {
  let data = '';
  res.on('data', (c) => { data += c; });
  res.on('end', () => { console.log(data); });
});
