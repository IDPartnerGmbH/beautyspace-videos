import json,subprocess,sys
p=json.load(open('vid.json'))['contents'][0]['parts'][0]['text']
b={"model":"gemini-omni-1.2-flash","input":p,"response_format":{"type":"video","aspect_ratio":"9:16","duration":"7s"}}
json.dump(b,open('req.json','w'))
