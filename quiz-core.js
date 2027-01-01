/* Open Academy Toolkit — portable, dependency-free diagnostic quiz logic. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.AcademyQuiz=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const limits={questions:30,options:8,profiles:10,text:1500};
  function cleanText(value,max,label){
    if(typeof value!=='string'||!value.trim()||value.length>max)
      throw new Error(label+' must be nonempty text (max '+max+' characters).');
    return value.trim();
  }
  function validate(data){
    if(!data||typeof data!=='object'||Array.isArray(data)||data.version!==1) throw new Error('Unsupported quiz format.');
    const title=cleanText(data.title,120,'Title');
    const intro=typeof data.intro==='string'?data.intro.trim():'';
    if(intro.length>limits.text) throw new Error('Introduction is too long.');
    if(!Array.isArray(data.questions)||data.questions.length<1||data.questions.length>limits.questions) throw new Error('Add 1–30 questions.');
    const questions=data.questions.map((q,i)=>{
      if(!q||!Array.isArray(q.options)||q.options.length<2||q.options.length>limits.options) throw new Error('Question '+(i+1)+' needs 2–8 answers.');
      return {text:cleanText(q.text,300,'Question '+(i+1)),options:q.options.map((o,j)=>{
        if(!o||!Number.isInteger(o.score)||o.score<0||o.score>10) throw new Error('Answer scores must be integers from 0 to 10.');
        return {text:cleanText(o.text,180,'Answer '+(j+1)),score:o.score};
      })};
    });
    if(!Array.isArray(data.profiles)||data.profiles.length<1||data.profiles.length>limits.profiles) throw new Error('Add 1–10 result profiles.');
    const profiles=data.profiles.map((p,i)=>{
      if(!p||!Number.isInteger(p.min)||p.min<0||p.min>100) throw new Error('Result thresholds must be integers from 0 to 100.');
      return {min:p.min,title:cleanText(p.title,100,'Result title '+(i+1)),description:cleanText(p.description,limits.text,'Result description '+(i+1))};
    }).sort((a,b)=>a.min-b.min);
    if(profiles[0].min!==0||new Set(profiles.map(p=>p.min)).size!==profiles.length) throw new Error('Thresholds must be unique and include 0.');
    const max=questions.reduce((sum,q)=>sum+Math.max(...q.options.map(o=>o.score)),0);
    const min=questions.reduce((sum,q)=>sum+Math.min(...q.options.map(o=>o.score)),0);
    if(max===min) throw new Error('At least one question needs different answer scores.');
    return {version:1,title,intro,questions,profiles};
  }
  function calculate(data,answers){
    const quiz=validate(data);
    if(!Array.isArray(answers)||answers.length!==quiz.questions.length) throw new Error('Answer every question.');
    let score=0,min=0,max=0;
    quiz.questions.forEach((q,i)=>{
      if(!Number.isInteger(answers[i])||answers[i]<0||answers[i]>=q.options.length) throw new Error('Choose an answer for question '+(i+1)+'.');
      score+=q.options[answers[i]].score;
      min+=Math.min(...q.options.map(o=>o.score)); max+=Math.max(...q.options.map(o=>o.score));
    });
    const percent=Math.round(100*(score-min)/(max-min));
    const profile=quiz.profiles.filter(p=>p.min<=percent).at(-1);
    return {score,min,max,percent,profile};
  }
  const sample={version:1,title:'Ready to launch your first course?',intro:'Answer three questions to identify your next step.',questions:[
    {text:'How clearly have you defined your audience?',options:[{text:'I am still exploring',score:0},{text:'I have a rough idea',score:1},{text:'I know who I want to help',score:2}]},
    {text:'How much course content have you prepared?',options:[{text:'None yet',score:0},{text:'I have an outline',score:1},{text:'I have a working first module',score:2}]},
    {text:'Have you tested your idea with potential learners?',options:[{text:'Not yet',score:0},{text:'I have spoken to a few people',score:1},{text:'I have feedback on a prototype',score:2}]}
  ],profiles:[{min:0,title:'Start with discovery',description:'Interview potential learners and pick one concrete problem your course will solve.'},{min:34,title:'Build a small prototype',description:'Draft one learning outcome and a short first module. Ask learners to test it.'},{min:67,title:'Prepare a pilot',description:'Invite a small group to try your course, gather feedback and improve before expanding.'}]};
  return {validate,calculate,sample,limits};
});
