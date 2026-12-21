export type Chapter={id:string;title:string;grade:number;board:string;subject:string;chapter:number;kind?:string;archive?:string;pdfOnly?:boolean;assets?:string[];html?:string;text?:string;markdown?:string;source?:string;headings:{id:string;text:string;level:number}[]};
export type Theme={name:string;bg:string;ink:string;accent:string;gradient:string;end:string;font:string;size:number;space:number;width:number;mid?:string;angle?:number};
export type Exam={id:string;name:string;ids:string[]};
export const BASE=process.env.NEXT_PUBLIC_BASE_PATH||'';
export const url=(p:string)=>BASE+p;
