// services/eventsService.js
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  orderBy, 
  query,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';

const eventsCollection = collection(db, 'events');

export const eventsService = {
  // Get all events ordered by date
  async getEvents() {
    try {
      const q = query(eventsCollection, orderBy('dateTime', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const events = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        events.push({
          id: doc.id,
          ...data,
          // Convert Firestore Timestamp to JavaScript Date
          dateTime: data.dateTime?.toDate?.() || new Date(data.dateTime)
        });
      });
      
      return events;
    } catch (error) {
      console.error('Error getting events:', error);
      throw error;
    }
  },

  // Create a new event
  async createEvent(eventData) {
    try {
      // Convert string date to Firestore Timestamp
      const eventWithTimestamp = {
        ...eventData,
        dateTime: Timestamp.fromDate(new Date(eventData.dateTime)),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const docRef = await addDoc(eventsCollection, eventWithTimestamp);
      
      // Return the created event with proper date
      return {
        id: docRef.id,
        ...eventData,
        dateTime: new Date(eventData.dateTime)
      };
    } catch (error) {
      console.error('Error creating event:', error);
      throw error;
    }
  },

  // Update an existing event
  async updateEvent(eventId, eventData) {
    try {
      const eventRef = doc(db, 'events', eventId);
      const eventWithTimestamp = {
        ...eventData,
        dateTime: Timestamp.fromDate(new Date(eventData.dateTime)),
        updatedAt: serverTimestamp()
      };

      await updateDoc(eventRef, eventWithTimestamp);
      
      return {
        id: eventId,
        ...eventData,
        dateTime: new Date(eventData.dateTime)
      };
    } catch (error) {
      console.error('Error updating event:', error);
      throw error;
    }
  },

  // Delete an event
  async deleteEvent(eventId) {
    try {
      const eventRef = doc(db, 'events', eventId);
      await deleteDoc(eventRef);
      return true;
    } catch (error) {
      console.error('Error deleting event:', error);
      throw error;
    }
  }
};