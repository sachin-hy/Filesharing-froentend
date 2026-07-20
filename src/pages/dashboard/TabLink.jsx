import React from 'react';

export default function TabLink(props) {
  
 
  let textStyle = props.active 
    ? "text-blue-600 border-blue-600" 
    : "text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300";

  return (
    <button
      onClick={props.onClick}
      
      className={`cursor-pointer py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors ${textStyle}`}
    >
      {props.children}
    </button>
  );
}