const questionSets = {
 math: [
  ["For {topic}, what information should be identified before choosing a method?",["Known values, the unknown and their relationship","The largest number only","An operation before reading","A preferred answer"],0,"Identify the known information and what must be found before selecting a method."],
  ["Which is a useful way to check a result in {topic}?",["Use an estimate or inverse operation","Remove the units","Change the given values","Skip the final step"],0,"An estimate or inverse operation can reveal an unreasonable result."],
  ["How can a diagram help with {topic}?",["It can make quantities and relationships visible","It replaces all reasoning","It guarantees an answer","It hides the given information"],0,"A suitable diagram makes the structure of a problem easier to understand."],
  ["Two solutions to a {topic} problem differ. What should be compared?",["Each step and the reasoning used","Only the final number","The handwriting","The length of the answer"],0,"Comparing each step helps locate an error or explain a valid difference."],
  ["Which shows understanding of {topic}?",["Explain the idea and apply it to a new example","Memorise one answer","Recognise the heading only","Copy a worked solution"],0,"Understanding includes explanation and transfer to a new situation."]
 ],
 science: [
  ["Which would be useful evidence when investigating {topic}?",["A relevant recorded observation or measurement","An unrelated memory","A guess made afterwards","An unsupported opinion"],0,"Relevant observations and measurements provide evidence."],
  ["How can a test about {topic} be made fair?",["Change the tested factor and control other factors","Change everything at once","Record only expected results","Avoid repeating observations"],0,"Controlling other factors helps identify what caused a result."],
  ["What makes an explanation of {topic} scientifically strong?",["Evidence linked to a logical account","Confidence alone","Ignoring conflicting evidence","Copying without checking"],0,"A scientific explanation connects evidence to a logical account."],
  ["If evidence about {topic} conflicts with a prediction, what should happen?",["Report the evidence and revise the explanation","Alter the measurements","Hide the result","Keep the prediction regardless"],0,"Scientific explanations should change when reliable evidence requires it."],
  ["Which activity best checks understanding of {topic}?",["Create a labelled model and explain its parts","Copy the heading","Memorise an unrelated fact","Guess"],0,"A labelled model with an explanation demonstrates conceptual understanding."]
 ],
 english: [
  ["What should support an interpretation of a text about {topic}?",["Relevant details or quotations from the text","An unsupported guess","An unrelated event","The passage length"],0,"Textual evidence makes an interpretation defensible."],
  ["Which revision improves a paragraph on {topic}?",["Keep one main idea and add relevant support","Add unrelated sentences","Remove punctuation","Repeat the opening"],0,"A focused paragraph develops one idea with relevant details."],
  ["How should an unfamiliar word in a {topic} passage be approached?",["Use surrounding sentences as context clues","Assume the opposite meaning","Ignore the passage","Choose randomly"],0,"Context clues help readers infer meaning."],
  ["What makes a summary of {topic} effective?",["It states the main ideas accurately and briefly","It includes every minor detail","It adds new events","It changes the meaning"],0,"A summary preserves central meaning without unnecessary detail."],
  ["Which response demonstrates comprehension of {topic}?",["Explain an idea in your own words with an example","Copy without understanding","List disconnected words","Answer another question"],0,"Paraphrasing and examples demonstrate comprehension."]
 ],
 social: [
  ["Which source is most useful for studying {topic}?",["A relevant map, record, first-hand account or dataset","An anonymous unsupported claim","An unrelated source","A guess"],0,"Sources should be relevant and evaluated for reliability and context."],
  ["Why is context important when learning {topic}?",["It explains how time, place and people shape events or patterns","It removes the need for evidence","It makes every source reliable","It replaces comparison"],0,"Context helps explain why events and patterns occur."],
  ["How should findings about {topic} be presented?",["Use accurate evidence and a clear explanation","List unsupported opinions","Hide the source","Mix unrelated facts"],0,"Good communication connects evidence to an explanation."],
  ["Two accounts of {topic} disagree. What should be compared?",["Their origin, purpose, evidence and perspective","Only their publication date","Their page length","Nothing"],0,"Evaluating origin, purpose and evidence helps assess different accounts."],
  ["Which demonstrates responsible application of {topic}?",["Connect it to a real example and explain the context","Assume one case explains all cases","Repeat a slogan","Ignore affected people"],0,"Responsible application recognises evidence and context."]
 ],
 computer: [
  ["What should be defined before designing a solution for {topic}?",["The problem, inputs and expected output","Random instructions","Unrelated colours","A final screenshot"],0,"A clear problem definition guides solution design."],
  ["How should a solution involving {topic} be tested?",["Try normal, boundary and unusual cases","Run it once only","Assume it works","Ignore errors"],0,"Testing varied cases helps reveal errors."],
  ["What is debugging in a task about {topic}?",["Trace steps, locate the cause and correct the error","Change unrelated code","Delete the project","Hide the output"],0,"Debugging is a systematic process of finding and correcting errors."],
  ["Which practice matters when handling data in {topic}?",["Check accuracy and protect private information","Share personal data publicly","Assume every source is correct","Remove labels"],0,"Responsible computing includes accuracy and privacy."],
  ["What best demonstrates understanding of {topic}?",["A working example with an explanation","A screenshot only","An unverified copied answer","Unrelated technical words"],0,"A working example and explanation show practical understanding."]
 ],
 art: [
  ["What is a useful starting point for a project on {topic}?",["Observe examples, identify the purpose and plan","Copy exactly","Choose materials at random","Avoid alternatives"],0,"Observation and planning connect creative choices to purpose."],
  ["How can a project about {topic} be improved?",["Review, seek feedback and revise purposefully","Change details randomly","Ignore the audience","Stop at the first draft"],0,"Reflection and revision improve creative work."],
  ["Which choice helps communicate an idea through {topic}?",["Select form and materials to support the message","Add details without reason","Ignore the viewer","Use every technique"],0,"Creative choices should support the intended idea."],
  ["Why compare examples of {topic}?",["To notice different approaches and traditions","To declare one style valid","To avoid interpretation","To make all work identical"],0,"Comparison reveals different ways people communicate ideas."],
  ["What belongs in a presentation of work on {topic}?",["Its intention, important choices and possible improvements","Only the material cost","A claim it cannot improve","An unrelated description"],0,"Explaining intention and decisions makes the creative process clear."]
 ]
};
export function buildTopicQuiz(subjectId,title,classNumber,topicIndex) {
 const group=subjectId==="mathematics"?"math":["physics","chemistry","biology","science"].includes(subjectId)?"science":
  ["history","geography","civics","economics","social"].includes(subjectId)?"social":
  ["mathematics","english","computer"].includes(subjectId)?subjectId:"art";
 const items=questionSets[group];
 return items.map((item,i)=>{
  const shift=(classNumber+topicIndex+i)%4;
  const answers=item[1].map((_,j)=>item[1][(j+shift)%4]);
  return {q:item[0].replaceAll("{topic}",title),a:answers,c:(item[2]-shift+4)%4,why:item[3]};
 });
}
