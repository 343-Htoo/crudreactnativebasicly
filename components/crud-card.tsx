
import api from '@/utils/api';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CrudCard = ({ 
  name,
   email , 
   id,
   onDelete
  }: { 
    name: string; 
    email: string ; 
    id:string 
    onDelete : () => void}) => {

      const fetchDelete = async() => {
            await api.delete(`/user/${id}`);
           onDelete();          
      }
    
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.button, styles.editButton]} 
        onPress={()=>router.navigate({
          pathname : "/add-edit-form",
          params: {
            type : "edit",
            name,
            email,
            id
          }
        }) as any}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={fetchDelete}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4, // Android shadow
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#636e72',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  editButton: {
    backgroundColor: '#0984e3',
  },
  deleteButton: {
    backgroundColor: '#d63031',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
})

export default CrudCard
