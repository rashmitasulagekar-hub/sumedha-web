// script.js
// Requires jQuery and jsPDF (umd). See HTML files for CDN links.

$(function(){
  // set footer year
  const y = new Date().getFullYear();
  $('#year, #year2, #year3').text(y);

  // simple nav highlight (already handled by active links but keep for SPA feel)
  $('.nav-links a').on('click', function(){
    $('.nav-links a').removeClass('active');
    $(this).addClass('active');
  });

  // Open placeholder: if user hasn't replaced photo, show subtle pulse
  const img = $('#profilePhoto');
  img.on('error', function(){
    // if photo missing, use a data URI or generated placeholder
    $(this).attr('src', 'data:image/svg+xml;utf8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
         <rect width="100%" height="100%" fill="#0b1220"/>
         <text x="50%" y="50%" fill="#6ee7b7" font-size="26" text-anchor="middle" dominant-baseline="central" font-family="Arial">Replace with your photo</text>
       </svg>`));
  });

  // ---------- DOWNLOAD: Resume ----------
  $('#downloadResumeDoc').on('click', function(){
    // Build HTML string for doc
    const html = `
      <html><head><meta charset="utf-8"><title>Resume - Sumedha Patil</title></head><body>
      <h2>Sumedha Patil</h2>
      <p>patilsumedha707@gmail.com • +91 86183 96095</p>
      <h3>Education</h3><p>Computer Science and Engineering</p>
      <h3>Skills</h3><ul><li>Python</li><li>JavaScript</li><li>HTML & CSS</li></ul>
      <h3>Internship</h3><ul><li>Full stack development</li><li>Web development</li></ul>
      <h3>Hobbies</h3><p>Reading books, Drawing</p>
      </body></html>`;
    const blob = new Blob([html], {type: 'application/msword'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sumedha_Patil_Resume.doc';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  $('#downloadResumePdf').on('click', async function(){
    // Use jsPDF (UMD module)
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:'pt', format:'a4'});
    const margin = 40;
    let y = 60;
    doc.setFontSize(18);
    doc.text("Sumedha Patil", margin, y);
    doc.setFontSize(11); y += 18;
    doc.text("patilsumedha707@gmail.com • +91 86183 96095", margin, y); y+=22;

    doc.setFontSize(13); doc.text("Education", margin, y); y+=16;
    doc.setFontSize(11); doc.text("Computer Science and Engineering", margin, y); y+=18;

    doc.setFontSize(13); doc.text("Skills", margin, y); y+=16;
    doc.setFontSize(11);
    const skills = ["Python","JavaScript","HTML & CSS"];
    skills.forEach(s => { doc.text("• " + s, margin+6, y); y+=14; });

    y+=6;
    doc.setFontSize(13); doc.text("Internship", margin, y); y+=16;
    doc.setFontSize(11);
    const intern = ["Full stack development","Web development"];
    intern.forEach(it => { doc.text("• " + it, margin+6, y); y+=14; });

    y+=6;
    doc.setFontSize(13); doc.text("Hobbies", margin, y); y+=16;
    doc.setFontSize(11); doc.text("Reading books, Drawing", margin, y);

    doc.save("Sumedha_Patil_Resume.pdf");
  });

  // ---------- DOWNLOAD: Biodata ----------
  $('#downloadBiodataDoc').on('click', function(){
    const html = `
      <html><head><meta charset="utf-8"><title>Bio-data - Sumedha Patil</title></head><body>
      <h2>Bio-data: Sumedha Patil</h2>
      <table>
        <tr><th>Name</th><td>Sumedha Patil</td></tr>
        <tr><th>Date of Birth</th><td>10/08/2003</td></tr>
        <tr><th>Gender</th><td>Female</td></tr>
        <tr><th>Father's Name</th><td>Kallappa Patil</td></tr>
        <tr><th>Mother's Name</th><td>Laxmi Patil</td></tr>
        <tr><th>Nationality</th><td>Indian</td></tr>
        <tr><th>Religion</th><td>Hindu (Hanbhar)</td></tr>
        <tr><th>Marital Status</th><td>Unmarried</td></tr>
        <tr><th>Languages Known</th><td>Kannada, Marathi, Hindi</td></tr>
        <tr><th>Hobbies</th><td>Drawing, Reading books</td></tr>
        <tr><th>Address</th><td>#08 Patil Galli Singinkopa, q. Khanapur, Dist: Belagavi</td></tr>
      </table>
      </body></html>`;
    const blob = new Blob([html], {type: 'application/msword'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sumedha_Patil_Biodata.doc';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  $('#downloadBiodataPdf').on('click', function(){
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:'pt', format:'a4'});
    const margin = 40;
    let y = 60;
    doc.setFontSize(18); doc.text("Bio-data: Sumedha Patil", margin, y); y+=28;
    doc.setFontSize(11);
    const rows = [
      ["Name","Sumedha Patil"],
      ["Date of Birth","10/08/2003"],
      ["Gender","Female"],
      ["Father's Name","Kallappa Patil"],
      ["Mother's Name","Laxmi Patil"],
      ["Nationality","Indian"],
      ["Religion","Hindu (Hanbhar)"],
      ["Marital Status","Unmarried"],
      ["Languages Known","Kannada, Marathi, Hindi"],
      ["Hobbies","Drawing, Reading books"],
      ["Address","#08 Patil Galli Singinkopa, q. Khanapur, Dist: Belagavi"]
    ];
    rows.forEach(r => {
      doc.setFont(undefined, 'bold'); doc.text(r[0] + ":", margin, y);
      doc.setFont(undefined, 'normal'); doc.text(r[1], margin + 160, y); y+=18;
    });
    doc.save("Sumedha_Patil_Biodata.pdf");
  });

});
