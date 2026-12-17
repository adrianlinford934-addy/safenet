const lessons = {
  phishing: {title:'Phishing', intro:'Phishing is a scam where someone pretends to be a trusted person or organisation to trick you into sharing information, clicking a harmful link or opening an attachment.', tips:['Check the sender’s full email address, not just the display name.','Be cautious of urgent messages asking for passwords, OTPs or payment.','Hover over links (or inspect the URL) before opening them.','Visit official websites directly instead of using unexpected links.']},
  malware: {title:'Malware', intro:'Malware is software designed to harm a device, disrupt its operation or access information without permission. Viruses, spyware, ransomware and trojans are common types.', tips:['Download apps only from trusted sources.','Keep your operating system and apps updated.','Use reputable security software and scan suspicious files.','Avoid unknown attachments, cracked software and unexpected downloads.']},
  passwords: {title:'Strong passwords', intro:'A strong password is difficult to guess and unique to one account. Long passphrases are often easier to remember and harder to crack than short, predictable passwords.', tips:['Aim for 12–16 or more characters.','Use a different password for every important account.','Consider a password manager to create and store unique passwords.','Turn on multi-factor authentication wherever it is available.']},
  firewall: {title:'Firewall', intro:'A firewall monitors and controls incoming and outgoing network traffic according to security rules. It can help block unwanted connections, but it does not replace safe browsing habits.', tips:['Keep your device firewall enabled.','Use trusted networks and secure router settings.','Review app permissions and connection prompts.','Keep devices updated; a firewall alone cannot stop every threat.']}
};
const detail = document.getElementById('lessonDetail');
function showLesson(key){
  const lesson=lessons[key]; if(!lesson)return;
  detail.innerHTML=`<div class="detail-content"><div><div class="section-kicker">QUICK GUIDE</div><h3>${lesson.title}</h3><p>${lesson.intro}</p></div><ul>${lesson.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`;
  document.querySelectorAll('.lesson-card').forEach(c=>c.classList.toggle('chosen',c.dataset.lesson===key));
}
document.querySelectorAll('.lesson-card').forEach(card=>{
  card.addEventListener('click',()=>showLesson(card.dataset.lesson));
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showLesson(card.dataset.lesson)}});
});

const passwordInput=document.getElementById('passwordInput');
const strengthLabel=document.getElementById('strengthLabel');
const strengthBar=document.getElementById('strengthBar');
const strengthFeedback=document.getElementById('strengthFeedback');
const checks={length:document.getElementById('lengthCheck'),case:document.getElementById('caseCheck'),number:document.getElementById('numberCheck'),symbol:document.getElementById('symbolCheck')};
function checkPassword(){
  const p=passwordInput.value;
  const tests={length:p.length>=12,case:/[a-z]/.test(p)&&/[A-Z]/.test(p),number:/\d/.test(p),symbol:/[^A-Za-z0-9]/.test(p)};
  Object.entries(tests).forEach(([key,pass])=>{checks[key].classList.toggle('passed',pass);checks[key].firstChild.textContent=pass?'✓':'○'});
  if(!p){strengthLabel.textContent='Not checked';strengthLabel.className='strength-empty';strengthBar.style.width='0';strengthBar.style.background='#667b98';strengthFeedback.textContent='Enter a password to see your result.';return;}
  let score=Object.values(tests).filter(Boolean).length;
  if(p.length<8)score=Math.min(score,1);
  const common=/password|123456|qwerty|letmein|admin/i.test(p);
  if(common)score=0;
  let level=score<=1?'Weak':score<=2?'Medium':'Strong';
  if(p.length>=16 && score>=3 && !common)level='Strong';
  const colors={Weak:'#ff647c',Medium:'#f4b84e',Strong:'#4ed6a1'};
  strengthLabel.textContent=level;strengthLabel.style.color=colors[level];
  strengthBar.style.width=({Weak:'25%',Medium:'60%',Strong:'100%'})[level];strengthBar.style.background=colors[level];
  strengthFeedback.textContent=common?'This password contains a commonly used word or pattern. Choose something less predictable.':({Weak:'Try a longer, less predictable password with more variety.',Medium:'A good start. Add length and variety to improve it.',Strong:'Nice work. Keep it unique and consider using a password manager.'})[level];
}
passwordInput.addEventListener('input',checkPassword);
document.getElementById('togglePassword').addEventListener('click',()=>{
  const show=passwordInput.type==='password';passwordInput.type=show?'text':'password';
  document.getElementById('togglePassword').setAttribute('aria-label',show?'Hide password':'Show password');
});

const questions=[
 {q:'You receive an unexpected email asking you to verify your bank account through a link. What should you do?',a:['Click the link quickly','Reply with your account details','Visit the bank’s official site directly','Forward it to your contacts'],c:2,why:'Go to the bank’s official website or app yourself. Unexpected links may lead to fake login pages.'},
 {q:'What is phishing mainly designed to do?',a:['Improve internet speed','Trick people into revealing information','Back up your files','Block unwanted network traffic'],c:1,why:'Phishing impersonates trusted sources to steal information or persuade people to take unsafe actions.'},
 {q:'Which of these is an example of malware?',a:['A spreadsheet','A web browser update','Ransomware','A strong passphrase'],c:2,why:'Ransomware is malware that can lock or encrypt files and demand payment.'},
 {q:'Which password is generally the strongest choice?',a:['adrian123','password2026','P@ssword!','River-Coffee-Cloud-47!'],c:3,why:'A long, less predictable passphrase with varied characters is harder to guess. Never reuse it.'},
 {q:'What is the safest action when an unknown sender attaches a file?',a:['Open it to check','Download it on your phone','Do not open it; verify the sender first','Send it to a friend'],c:2,why:'Unexpected attachments can contain malware. Verify through a trusted channel before opening.'},
 {q:'What does a firewall help to do?',a:['Control network traffic','Charge your laptop','Create stronger passwords','Remove every virus automatically'],c:0,why:'A firewall applies rules to incoming and outgoing network connections. It is one layer of security.'},
 {q:'Why should you use a different password for each important account?',a:['It makes typing faster','A breach of one account is less likely to expose others','It removes the need for updates','It prevents all phishing'],c:1,why:'Unique passwords stop attackers from using a leaked password to access your other accounts.'},
 {q:'What is multi-factor authentication (MFA)?',a:['Using the same password twice','Adding another verification step','Changing your username daily','Turning off account alerts'],c:1,why:'MFA asks for an additional proof of identity, such as an authenticator-app code or security key.'},
 {q:'A website address looks slightly different from the official brand website. What should you do?',a:['Enter your password anyway','Assume it is safe if it has a logo','Check the address carefully and use the official site','Share the link publicly'],c:2,why:'Lookalike domains are often used in scams. Type the official address yourself or use a trusted bookmark.'},
 {q:'Which habit helps keep your devices safer?',a:['Ignoring software updates','Installing apps from unknown links','Sharing one password with friends','Installing updates from official sources'],c:3,why:'Updates from official sources often fix security weaknesses. Keep devices and apps up to date.'}
];
let current=0,answers=Array(questions.length).fill(null);
const questionText=document.getElementById('questionText'),answerList=document.getElementById('answerList'),nextBtn=document.getElementById('nextQuestion');
function renderQuestion(){
  const item=questions[current];
  document.getElementById('questionCount').textContent=`QUESTION ${String(current+1).padStart(2,'0')} / 10`;
  document.getElementById('progressPercent').textContent=`${Math.round((current+1)/10*100)}%`;
  document.getElementById('quizProgress').style.width=`${(current+1)/10*100}%`;
  questionText.textContent=item.q;answerList.innerHTML='';
  item.a.forEach((answer,index)=>{
    const button=document.createElement('button');button.type='button';button.className='answer-option'+(answers[current]===index?' selected':'');
    button.innerHTML=`<span class="letter">${String.fromCharCode(65+index)}</span><span></span>`;
    button.querySelector('span:last-child').textContent=answer;
    button.addEventListener('click',()=>{answers[current]=index;renderQuestion();});
    answerList.appendChild(button);
  });
  nextBtn.disabled=answers[current]===null;
  nextBtn.innerHTML=current===9?'See my score <span>✓</span>':'Next question <span>→</span>';
  document.getElementById('answerHint').textContent=answers[current]===null?'Select the best answer to continue.':'Answer selected. You can change it before continuing.';
}
function finishQuiz(){
  const score=answers.reduce((sum,a,i)=>sum+(a===questions[i].c?1:0),0);
  document.getElementById('quizCard').hidden=true;const result=document.getElementById('quizResult');result.hidden=false;
  document.getElementById('resultScore').textContent=`${score} / 10 correct`;
  document.getElementById('resultTitle').textContent=score>=8?'Excellent work!':score>=5?'Good progress!':'Keep learning!';
  document.getElementById('resultMessage').textContent=score>=8?'You have a solid grasp of these cybersecurity basics. Keep practising safe habits.':score>=5?'You know some important basics. Review the lessons and try again to improve your score.':'Every expert starts somewhere. Revisit the four lessons and take the quiz again.';
}
nextBtn.addEventListener('click',()=>{if(answers[current]===null)return;if(current<9){current++;renderQuestion();}else finishQuiz();});
document.getElementById('restartQuiz').addEventListener('click',()=>{current=0;answers=Array(questions.length).fill(null);document.getElementById('quizResult').hidden=true;document.getElementById('quizCard').hidden=false;renderQuestion();});
renderQuestion();

const menuToggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
