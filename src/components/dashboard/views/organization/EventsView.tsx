<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  setEvents,
  setMembers,
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, EventProgram } from '../../../../types';
import Modal from '../../../common/Modal';
=======
import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  addEvent, 
  registerForEvent, 
  assignVolunteer, 
  logEventAttendance 
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, EventProgram } from '../../../../types';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { Plus, Eye, ClipboardCheck, X, Check } from 'lucide-react';

interface EventsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function EventsView({ session, tenant }: EventsViewProps) {
  const dispatch = useAppDispatch();
  const { events: allEvents, members } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
<<<<<<< HEAD
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const branchMembers = members.filter(m => m.tenantId === tenant.id);
  const branchEvents = allEvents.filter(e => e.tenantId === tenant.id);

  // Events State
  const [showEventForm, setShowEventForm] = useState(false);
  const [eTitle, setETitle] = useState('');
  const [eType, setEType] = useState<EventProgram['type']>('Conferences');
  const [eDate, setEDate] = useState(new Date().toISOString().substring(0, 10));
  const [eLocation, setELocation] = useState('');
  const [selectedEventForView, setSelectedEventForView] = useState<EventProgram | null>(null);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [showEventAttendanceForm, setShowEventAttendanceForm] = useState(false);
  const [eventAttendanceStates, setEventAttendanceStates] = useState<{ [memberId: string]: boolean }>({});

<<<<<<< HEAD
  useEffect(() => {
    const fetchEventsData = async () => {
      try {
        const [evtRes, memRes] = await Promise.all([
          axios.get(`${baseUrl}/v1/organization/events`, {
            params: { tenantId: tenant.id, tenantCode: tenant.code },
          }),
          axios.get(`${baseUrl}/v1/organization/members`, {
            params: { tenantId: tenant.id, tenantCode: tenant.code },
          }),
        ]);
        if (evtRes.data?.data) dispatch(setEvents(evtRes.data.data));
        if (memRes.data?.data) dispatch(setMembers(memRes.data.data));
      } catch (err) {
        console.error('Failed to fetch events data:', err);
      }
    };
    fetchEventsData();
  }, [tenant.id, tenant.code, baseUrl, dispatch]);

=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <div>
          <h3 className="text-sm font-bold text-white">Events & Church Programs</h3>
          <p className="text-xs text-neutral-400">Plan retreat programs, configure crusades or weddings, assign volunteer workers, and manage RSVPs.</p>
        </div>
        <button
          onClick={() => {
<<<<<<< HEAD
            setShowEventForm(true);
=======
            setShowEventForm(!showEventForm);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            setETitle('');
            setEType('Conferences');
            setEDate(new Date().toISOString().substring(0, 10));
            setELocation('');
          }}
          className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all"
          style={{ backgroundColor: activeColor }}
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Program</span>
        </button>
      </div>

<<<<<<< HEAD
      <Modal
        open={showEventForm}
        onClose={() => setShowEventForm(false)}
        title="New Program Registration"
        description="Schedule a conference, retreat, training, crusade, or special service."
      >
        <div className="space-y-4">
=======
      {showEventForm && (
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
          <h4 className="text-xs font-bold text-white uppercase">New Program Registration</h4>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Program / Event Title</label>
              <input
                type="text"
                placeholder="e.g. Workers Retreat 2026"
                value={eTitle}
                onChange={(e) => setETitle(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Program Category</label>
              <select
                value={eType}
                onChange={(e) => setEType(e.target.value as any)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              >
                <option value="Conferences">Conferences</option>
                <option value="Retreats">Retreats</option>
                <option value="Trainings">Trainings</option>
                <option value="Crusades">Crusades</option>
                <option value="Baptisms">Baptisms</option>
                <option value="Weddings">Weddings</option>
                <option value="Special Services">Special Services</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Program Date</label>
              <input
                type="date"
                value={eDate}
                onChange={(e) => setEDate(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Location / Venue</label>
              <input
                type="text"
                placeholder="e.g. Main Sanctuary"
                value={eLocation}
                onChange={(e) => setELocation(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-2">
            <button
              onClick={() => setShowEventForm(false)}
              className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
<<<<<<< HEAD
              onClick={async () => {
                if (!eTitle) return;
                try {
                  const res = await axios.post(`${baseUrl}/v1/organization/events`, {
                    tenantId: tenant.id,
                    tenantCode: tenant.code,
                    title: eTitle,
                    type: eType,
                    date: eDate,
                    location: eLocation || 'Main Sanctuary',
                  });
                  if (res.data?.data) {
                    dispatch(setEvents([res.data.data, ...allEvents]));
                  }
                } catch (err) {
                  console.error('Failed to create event:', err);
                }
=======
              onClick={() => {
                if (!eTitle) return;
                dispatch(addEvent({
                  tenantId: tenant.id,
                  title: eTitle,
                  type: eType,
                  date: eDate,
                  location: eLocation
                }));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                setShowEventForm(false);
              }}
              className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
              style={{ backgroundColor: activeColor }}
            >
              Save Event
            </button>
          </div>
        </div>
<<<<<<< HEAD
      </Modal>
=======
      )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branchEvents.map(evt => (
          <div key={evt.id} className="glass-panel p-6 rounded-2xl border border-neutral-900 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">{evt.type}</span>
                  <h4 className="text-base font-extrabold text-white">{evt.title}</h4>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800 text-neutral-400">
                  {evt.date}
                </span>
              </div>

              <div className="mt-3 text-[11px] text-neutral-400 space-y-1">
                <p><strong>Venue:</strong> {evt.location || 'Sanctuary Hall'}</p>
                <p><strong>RSVPs:</strong> {evt.registrantIds.length} Congregants Registered</p>
                <p><strong>Volunteers:</strong> {Object.keys(evt.volunteerAssignments).length} Assigned Workers</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-neutral-900/60">
              <button
                onClick={() => {
                  setSelectedEventForView(evt);
                  setShowVolunteerForm(false);
                  setShowEventAttendanceForm(false);
                }}
                className="text-xs text-neutral-400 hover:text-white font-bold transition-colors flex items-center space-x-1.5"
              >
                <Eye className="w-4 h-4" />
                <span>Manage Program Details</span>
              </button>
              <button
                onClick={() => {
                  setSelectedEventForView(evt);
                  setShowVolunteerForm(false);
                  setShowEventAttendanceForm(true);
                  const initialStates: { [id: string]: boolean } = {};
                  evt.registrantIds.forEach(id => {
                    initialStates[id] = evt.attendanceIds.includes(id);
                  });
                  setEventAttendanceStates(initialStates);
                }}
                className="text-xs font-bold transition-colors flex items-center space-x-1.5"
                style={{ color: activeColor }}
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Mark Event Attendance</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedEventForView && !showEventAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">{selectedEventForView.title} ({selectedEventForView.type})</h3>
                <p className="text-xs text-neutral-400">Date: {selectedEventForView.date} | Venue: {selectedEventForView.location}</p>
              </div>
              <button
                onClick={() => setSelectedEventForView(null)}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">RSVP Registration</h4>
                
                <div className="flex space-x-2">
                  <select
                    id="event-rsvp-select"
                    className="flex-1 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  >
                    <option value="">Register Congregant...</option>
                    {branchMembers
                      .filter(m => !selectedEventForView.registrantIds.includes(m.id))
                      .map(m => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
                      ))
                    }
                  </select>
                  <button
<<<<<<< HEAD
                    onClick={async () => {
                      const selectEl = document.getElementById('event-rsvp-select') as HTMLSelectElement;
                      if (selectEl && selectEl.value) {
                        const memberId = selectEl.value;
                        try {
                          const res = await axios.post(`${baseUrl}/v1/organization/events/${selectedEventForView.id}/register`, { memberId });
                          if (res.data?.data) {
                            const updated = res.data.data;
                            dispatch(setEvents(allEvents.map(e => e.id === updated.id ? updated : e)));
                            setSelectedEventForView(updated);
                          }
                        } catch (err) {
                          console.error('RSVP failed:', err);
                        }
=======
                    onClick={() => {
                      const selectEl = document.getElementById('event-rsvp-select') as HTMLSelectElement;
                      if (selectEl && selectEl.value) {
                        dispatch(registerForEvent({ eventId: selectedEventForView.id, memberId: selectEl.value }));
                        setSelectedEventForView({
                          ...selectedEventForView,
                          registrantIds: [...selectedEventForView.registrantIds, selectEl.value]
                        });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                        selectEl.value = '';
                      }
                    }}
                    className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
                    style={{ backgroundColor: activeColor }}
                  >
                    Register
                  </button>
                </div>

                <div className="max-h-36 overflow-y-auto border border-neutral-900 rounded-xl p-3 bg-neutral-950/40">
                  {selectedEventForView.registrantIds.length === 0 ? (
                    <p className="text-[11px] text-neutral-500 italic">No registrations for this event yet.</p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {selectedEventForView.registrantIds.map(id => {
                        const m = branchMembers.find(mem => mem.id === id);
                        if (!m) return null;
                        return (
                          <div key={id} className="text-xs text-neutral-300 p-1.5 bg-neutral-900/60 rounded border border-neutral-900">
                            {m.firstName} {m.lastName}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Volunteer Duty Assignments</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    id="event-volunteer-select"
                    className="sm:col-span-2 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  >
                    <option value="">Select Volunteer...</option>
                    {branchMembers.map(m => (
                      <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    id="event-role-input"
                    placeholder="Role (e.g. Usher)"
                    className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  />
                </div>
                <button
<<<<<<< HEAD
                  onClick={async () => {
                    const selectEl = document.getElementById('event-volunteer-select') as HTMLSelectElement;
                    const roleEl = document.getElementById('event-role-input') as HTMLInputElement;
                    if (selectEl && selectEl.value && roleEl && roleEl.value) {
                      const memberId = selectEl.value;
                      const role = roleEl.value;
                      try {
                        const res = await axios.post(`${baseUrl}/v1/organization/events/${selectedEventForView.id}/volunteers`, { memberId, role });
                        if (res.data?.data) {
                          const updated = res.data.data;
                          dispatch(setEvents(allEvents.map(e => e.id === updated.id ? updated : e)));
                          setSelectedEventForView(updated);
                        }
                      } catch (err) {
                        console.error('Volunteer assignment failed:', err);
                      }
=======
                  onClick={() => {
                    const selectEl = document.getElementById('event-volunteer-select') as HTMLSelectElement;
                    const roleEl = document.getElementById('event-role-input') as HTMLInputElement;
                    if (selectEl && selectEl.value && roleEl && roleEl.value) {
                      dispatch(assignVolunteer({ eventId: selectedEventForView.id, memberId: selectEl.value, role: roleEl.value }));
                      setSelectedEventForView({
                        ...selectedEventForView,
                        volunteerAssignments: {
                          ...selectedEventForView.volunteerAssignments,
                          [selectEl.value]: roleEl.value
                        }
                      });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                      selectEl.value = '';
                      roleEl.value = '';
                    }
                  }}
                  className="w-full py-2 rounded-lg text-white text-xs font-bold transition-colors"
                  style={{ backgroundColor: activeColor }}
                >
                  Assign Duty Role
                </button>

                <div className="max-h-36 overflow-y-auto border border-neutral-900 rounded-xl p-3 bg-neutral-950/40">
                  {Object.keys(selectedEventForView.volunteerAssignments).length === 0 ? (
                    <p className="text-[11px] text-neutral-500 italic">No volunteer tasks assigned yet.</p>
                  ) : (
                    <div className="space-y-1.5">
                      {Object.entries(selectedEventForView.volunteerAssignments).map(([id, role]) => {
                        const m = branchMembers.find(mem => mem.id === id);
                        if (!m) return null;
                        return (
                          <div key={id} className="flex justify-between text-xs text-neutral-300 p-2 bg-neutral-900/60 rounded border border-neutral-900">
                            <span>{m.firstName} {m.lastName}</span>
                            <span className="font-bold text-neutral-400 font-mono uppercase text-[9px]">{role}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

            </div>

            <div className="p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end">
              <button
                onClick={() => setSelectedEventForView(null)}
                className="px-5 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white text-xs font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedEventForView && showEventAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Event Attendance: {selectedEventForView.title}</h3>
                <p className="text-xs text-neutral-400">Mark registered attendees who actually checked in during the event.</p>
              </div>
              <button
                onClick={() => {
                  setSelectedEventForView(null);
                  setShowEventAttendanceForm(false);
                }}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {selectedEventForView.registrantIds.length === 0 ? (
                <p className="text-xs text-neutral-500 italic">No members registered for this event. Register members before marking attendance.</p>
              ) : (
                <div className="space-y-2">
                  {selectedEventForView.registrantIds.map(id => {
                    const m = branchMembers.find(mem => mem.id === id);
                    if (!m) return null;
                    const isPresent = !!eventAttendanceStates[id];
                    return (
                      <div
                        key={id}
                        onClick={() => {
                          setEventAttendanceStates({
                            ...eventAttendanceStates,
                            [id]: !isPresent
                          });
                        }}
                        className={`flex justify-between items-center p-3 rounded-xl border cursor-pointer transition-all ${
                          isPresent 
                            ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                            : 'bg-neutral-950/40 border-neutral-900 text-neutral-400 hover:border-neutral-800'
                        }`}
                      >
                        <span>{m.firstName} {m.lastName}</span>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          isPresent ? 'border-emerald-500 bg-emerald-500 text-neutral-950' : 'border-neutral-700'
                        }`}>
                          {isPresent && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end space-x-2">
              <button
                onClick={() => {
                  setSelectedEventForView(null);
                  setShowEventAttendanceForm(false);
                }}
                className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
<<<<<<< HEAD
                onClick={async () => {
                  const presentIds = Object.entries(eventAttendanceStates)
                    .filter(([_, present]) => present)
                    .map(([id]) => id);
                  try {
                    const res = await axios.post(`${baseUrl}/v1/organization/events/${selectedEventForView.id}/attendance`, {
                      memberIds: presentIds,
                    });
                    if (res.data?.data) {
                      const updated = res.data.data;
                      dispatch(setEvents(allEvents.map(e => e.id === updated.id ? updated : e)));
                    }
                  } catch (err) {
                    console.error('Event attendance log failed:', err);
                  }
=======
                onClick={() => {
                  const presentIds = Object.entries(eventAttendanceStates)
                    .filter(([_, present]) => present)
                    .map(([id]) => id);
                  dispatch(logEventAttendance({
                    eventId: selectedEventForView.id,
                    memberIds: presentIds
                  }));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                  setSelectedEventForView(null);
                  setShowEventAttendanceForm(false);
                }}
                className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
                style={{ backgroundColor: activeColor }}
              >
                Save Event Attendance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
