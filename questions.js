const TITLE="Bite & Beyond — Customer Feedback Survey (IIM Raipur)";
const DESC="Thank you for supporting Bite & Beyond during our Marketing Management-II campus run! Take 2 minutes to share your honest feedback—your responses will help us evaluate our venture and improve future student initiatives.";
const Q=[
{id:"q1",type:"single",q:"How many times did you visit Bite & Beyond during our campus run?",o:["Once","2–3 times","4+ times","I didn't get a chance to visit"]},
{id:"q2",type:"multi",q:"Which Bite & Beyond offerings did you try?",o:["Pani Puri (Classic / Meetha / Sukha Puri)","Dahi Puri","Dahi Papri Chaat","Healthy Meal Boxes / Rice Bowls","Campus VR Experience","Hostel Room Delivery"]},
{id:"q3",type:"single",q:"How did you first hear about Bite & Beyond?",o:["Friends / Word of mouth","WhatsApp group / broadcast","Instagram (@beyondcampus_iimraipur)","Campus posters","Walked past the stall (H2–H3 / Quadrangle)"]},
{id:"q4",type:"scale",min:1,max:5,lo:"Poor",hi:"Excellent",q:"Rate your overall experience with Bite & Beyond."},
{id:"q5",type:"grid",q:"How would you rate the following aspects? (1 = Poor, 5 = Excellent)",rows:["Taste & Quality","Hygiene & Serving","Value for Money","Service Speed & Crowd Management","Stall Vibe & Lighting"]},
{id:"q6",type:"single",q:"Which item was your absolute favorite?",o:["Pani Puri","Dahi Puri","Dahi Papri Chaat","Meal Box / Rice Bowl","VR Experience"]},
{id:"q7",type:"text",q:"Compared to other food stalls on campus, what made Bite & Beyond stand out (or fall short)?"},
{id:"q8",type:"single",q:"Did you notice or try our Hostel Room Delivery or Meal Box options? If not, what held you back?",o:["Tried and loved it","Tried, could be improved","Didn't know about it","Price felt slightly high","Preferred eating fresh chaat at the stall"]},
{id:"q9",type:"scale",min:0,max:10,lo:"Not at all likely",hi:"Extremely likely",q:"How likely are you to recommend Bite & Beyond to a friend if we reopen next term?"},
{id:"q10",type:"text",q:"If Bite & Beyond returns to campus next term, what should we bring back or add to the menu?"},
{id:"q11",type:"para",opt:true,q:"Any final feedback, shoutout, or suggestion for the team? (Optional)"}
];
