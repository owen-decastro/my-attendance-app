// import React from "react";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const SERVER_URL = "https://decastro-class-management-server.vercel.app/users"


export default function Index() {

const [lastName, setlastName] = useState(``);
const [firstName, setfirstName] = useState(``);
const [section, setsection] = useState(``);
const [status, setstatus] = useState(``);
const [message,setMessage] = useState('');
const[locallastName, setLocalLastName] = useState(``);
const[localfirstName, setLocalFirstName] = useState(``);
const[localsection, setLocalSection] = useState(``);
const[localstatus, setLocalStatus] = useState(``);  
const[localmessage, setLocalmessage] = useState( ``);
const [showResult, setShowResult] = useState(false);




const handlePresent = async () => {
  setMessage('Submitting Present Attendance');
  setLocalLastName (lastName);
  setLocalFirstName (firstName);
  setLocalSection (section);
  setLocalStatus("Present")

  setShowResult(true);
  setTimeout(() => {
  setShowResult(false);
  setMessage("");
  }, 3000);


  try{

  }
  catch(error){

  }
};

const handleAbsent = async () => {
  setMessage('Submitting Absent Attendance');
  setLocalLastName (lastName);
  setLocalFirstName (firstName);
  setLocalSection (section);
  setLocalStatus("Absent")
  
  setShowResult(true);
  setTimeout(() => {
  setShowResult(false);
  setMessage("");
  }, 3000);

    try{

  }
  catch(error){
    
  }

};

  return (
    <View style={styles.main}>
      <View style={styles.cont1}>
        <Text style={styles.title}>Attendance Form</Text>
        <View style={styles.flex}>
          <Text style={styles.label}>Last Name:</Text>
          <TextInput
          value={lastName} 
          onChangeText={setlastName}
          placeholder="Enter something" style={styles.input} />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput
          value={firstName}
          onChangeText ={setfirstName} 
          placeholder="Enter something" style={styles.input} />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Section:</Text>
          <TextInput
          value={section}
          onChangeText ={setsection}  
          placeholder="Enter something" style={styles.input} />
        </View>

        {showResult && (
          <>
            <Text>
              Last Name: {locallastName} | First Name: {localfirstName} | Section: {localsection} | Status: {localstatus}
            </Text>
            

          </>
        )}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.submit} onPress={handlePresent}>
            <Text style={styles.buttonText}>PRESENT</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancel} onPress={handleAbsent}>
            <Text style={styles.buttonText}>ABSENT</Text>
          </TouchableOpacity>

        </View>
        <Text style={styles.messageText}>{message}</Text>
        <View>
          
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },

  cont1: {
    width: "80%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 5,
  },

  flex: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  messageText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  label: {
    width: 80,
    paddingRight: 10,
    fontSize: 16,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "	 #000000",
    borderRadius: 5,
    padding: 10,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  submit: {
    backgroundColor: "#DB1020",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  cancel: {
    backgroundColor: "#FFD700",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});


