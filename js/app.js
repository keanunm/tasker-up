/**
 * TASKER UP! — Smart Conversational Task & Project Manager
 * Full client-side architecture with Project Folders, Custom Categories,
 * Conversational Quick-Entry, Natural Language Parsing, and LocalStorage.
 */

(function () {
  'use strict';

  // ==========================================
  // 1. CONSTANTS & DEFAULT DATA
  // ==========================================
  const STORAGE_KEY = 'tasker_up_state_v2';
  const SOUND_KEY = 'tasker_up_sound_enabled';
  const LANG_KEY = 'tasker_up_language_v1';

  const TRANSLATIONS = {
    en: {
      views_header: 'Views',
      view_all: 'All Tasks',
      view_today: 'Today',
      view_important: 'Important',
      view_completed: 'Completed',
      view_unassigned: 'No Folder',
      view_history: 'History',
      history_badge: 'Activity Log',
      history_desc: 'Chronological timeline of tasks, folders, categories, and collaborator activity',
      history_stat_total: 'Total Activity',
      history_stat_added: 'Tasks Added',
      history_stat_completed: 'Tasks Completed',
      history_stat_changes: 'Project & Team',
      history_all: 'All Activity',
      history_added: 'Added',
      history_completed: 'Completed',
      history_filter_org: 'Folders & Categories',
      history_filter_collab: 'Collaborators',
      history_all_folders: 'All Folders & Projects',
      history_clear: 'Clear History',
      history_action_added: 'Added',
      history_action_completed: 'Completed',
      history_action_cat_created: 'Category Created',
      history_action_cat_moved: 'Category Moved',
      history_action_cat_removed: 'Category Removed',
      history_action_folder_created: 'Folder Created',
      history_action_folder_removed: 'Folder Removed',
      history_action_collab_joined: 'Collaborator Joined',
      history_action_collab_kicked: 'Collaborator Kicked',
      history_action_collab_left: 'Collaborator Left',
      history_removed_badge: 'Removed',
      history_empty_title: 'No activity recorded yet',
      history_empty_desc: 'Tasks, folders, categories, and collaborator events will appear here in chronological order.',
      toast_history_cleared: 'Activity history cleared',
      sec_history: 'Activity History',
      sec_history_desc: 'Clear your recorded timeline of added and completed tasks',
      btn_clear_history: 'Clear Activity History',
      history_events_recorded: 'events recorded',
      projects_categories: 'Projects & Categories',
      btn_new_category: '+ Category',
      btn_new_folder: '+ Folder',
      btn_settings: 'Settings',
      search_placeholder: 'Filter tasks, #tag, or @folder...',
      stat_done: 'done',
      fast_message_add: 'Fast Message Add',
      input_placeholder: "Write a message to add to tasks... (e.g. 'Review client proposal #Work @Alpha !high ^tomorrow')",
      btn_add_task: 'Add Task',
      folder_prefix: 'Folder: ',
      no_folder: 'No Folder',
      no_category: 'No Category',
      priority_prefix: 'Priority: ',
      no_due_date: 'No Due Date',
      date_today: 'Today',
      date_tomorrow: 'Tomorrow',
      date_yesterday: 'Yesterday',
      sort_by: 'Sort by:',
      sort_newest: 'Newest First',
      sort_oldest: 'Oldest First',
      sort_priority: 'Priority (High to Low)',
      sort_due: 'Due Date (Earliest)',
      sort_title: 'Alphabetical (A-Z)',
      tab_all: 'All',
      tab_active: 'Active',
      tab_completed: 'Completed',
      empty_title: 'No tasks found',
      empty_desc: 'Try relaxing your filter, search query, or write a new task above.',
      btn_write_task: 'Write a Task',
      prio_urgent: 'Urgent',
      prio_normal: 'Normal',
      prio_low: 'Low',
      general_categories: 'General Categories (No Folder)',
      add_category_inside: '+ Add Category',
      settings_title: 'Settings & Preferences',
      settings_subtitle: 'Customize language, audio feedback, and manage backups',
      sec_profile: 'Your Display Name',
      sec_profile_desc: 'Your name shown across collaborative projects, chat, and task assignments',
      sec_language: 'Language',
      sec_language_desc: 'Choose your preferred display language',
      sec_sound: 'Sound Effects',
      sec_sound_desc: 'Play audio feedback when adding, completing, or removing tasks',
      sound_enabled: 'Enabled',
      sound_muted: 'Muted (Off)',
      sec_backup: 'Data Backup & Restore',
      sec_backup_desc: 'Export your tasks to a JSON file or restore from a previous backup',
      btn_export: '📥 Export Workspace (JSON)',
      btn_import: '📤 Import Workspace (JSON)',
      btn_add_sample_tasks: '➕ Add Sample Tasks',
      btn_reset: '➕ Add Sample Tasks',
      btn_done: 'Done',
      modal_cat_new: 'Create New Category',
      modal_cat_edit: 'Edit Category',
      modal_cat_name: 'Category Name',
      modal_cat_folder: 'Folder (Included Inside)',
      modal_cat_color: 'Select Accent Color',
      modal_cat_icon: 'Select Icon',
      modal_cat_preview: 'Preview Badge',
      modal_folder_new: 'Create New Project Folder',
      modal_folder_edit: 'Edit Project Folder',
      modal_folder_name: 'Folder Name',
      modal_folder_desc: 'Short Description',
      modal_task_edit: 'Edit Task Details',
      modal_task_title: 'Task Title',
      modal_task_notes: 'Notes / Context',
      modal_task_folder: 'Folder (Project)',
      modal_task_category: 'Category',
      modal_task_priority: 'Priority',
      modal_task_due: 'Due Date',
      modal_task_completed: 'Completed Status',
      modal_task_completed_date: 'Date & Time Completed',
      btn_delete_task: 'Delete Task',
      btn_save_changes: 'Save Changes',
      btn_cancel: 'Cancel',
      toast_task_added: 'Task added to your workspace!',
      toast_task_completed: 'Completed: ',
      toast_task_deleted: 'Task deleted',
      toast_sound_on: 'Audio feedback turned ON',
      toast_sound_off: 'Audio muted',
      toast_lang_changed: 'Language updated',
      btn_attach: 'Attachments',
      attach_drop_prompt: 'Attach images or files (click, drop, or paste)',
      attach_count_label: 'attachments',
      btn_download: 'Download',
      toast_file_too_large: 'File exceeds the 10 MB limit:',
      btn_add_ai_project: 'Add AI',
      btn_ai_active: 'AI Active',
      sec_ai_title: 'AI Assistant',
      sec_ai_desc: 'Pick an AI, paste 1 key, and click Connect — no coding or terminal setup needed',
      ai_free_badge: 'Free',
      ai_paste_gemini_key: '1. Paste your Gemini API Key',
      ai_paste_claude_key: '1. Paste your Claude API Key',
      ai_paste_antigravity_key: '1. Paste your Gemini API Key (runs Antigravity in browser)',
      ai_get_free_key: 'Get Free Key',
      ai_get_api_key: 'Get API Key',
      btn_connect_ai: 'Connect',
      ai_model_option: 'Model (auto-selected)',
      ai_advanced_mcp_summary: 'Advanced: Connect External Desktop / CLI Agents (Optional)',
      btn_ai_guide: 'Step-by-Step Guide',
      ai_guide_title: 'How to Connect AI — Step-by-Step Guide',
      ai_guide_subtitle: 'Connect Gemini, Claude, or Antigravity to auto-do tasks and chat in your projects',
      btn_got_it: 'Got It!',
      ai_interact_toggle: 'Enable AI Interaction (Auto-do tasks & AI Chat)',
      ai_autocomplete_toggle: 'Mark tasks completed automatically when AI finishes them',
      ai_working: 'AI Working...',
      ai_done_badge: 'AI Done',
      btn_run_ai: 'Run AI'
    },
    es: {
      views_header: 'Vistas',
      view_all: 'Todas las tareas',
      view_today: 'Hoy',
      view_important: 'Importante',
      view_completed: 'Completadas',
      view_unassigned: 'Sin carpeta',
      view_history: 'Historial',
      history_badge: 'Registro de Actividad',
      history_desc: 'Cronología de tareas, carpetas, categorías y colaboradores en tus proyectos',
      history_stat_total: 'Actividad Total',
      history_stat_added: 'Tareas Añadidas',
      history_stat_completed: 'Tareas Completadas',
      history_stat_changes: 'Proyecto y Equipo',
      history_all: 'Toda la Actividad',
      history_added: 'Añadidas',
      history_completed: 'Completadas',
      history_filter_org: 'Carpetas y Categorías',
      history_filter_collab: 'Colaboradores',
      history_all_folders: 'Todas las Carpetas y Proyectos',
      history_clear: 'Borrar Historial',
      history_action_added: 'Añadida',
      history_action_completed: 'Completada',
      history_action_cat_created: 'Categoría Creada',
      history_action_cat_moved: 'Categoría Movida',
      history_action_cat_removed: 'Categoría Eliminada',
      history_action_folder_created: 'Carpeta Creada',
      history_action_folder_removed: 'Carpeta Eliminada',
      history_action_collab_joined: 'Colaborador Unido',
      history_action_collab_kicked: 'Colaborador Expulsado',
      history_action_collab_left: 'Colaborador Salió',
      history_removed_badge: 'Eliminada',
      history_empty_title: 'Aún no hay actividad registrada',
      history_empty_desc: 'Las tareas, carpetas, categorías y colaboradores aparecerán aquí en orden cronológico.',
      toast_history_cleared: 'Historial de actividad borrado',
      sec_history: 'Historial de Actividad',
      sec_history_desc: 'Borra el registro cronológico de tareas añadidas y completadas',
      btn_clear_history: 'Borrar Historial de Actividad',
      history_events_recorded: 'eventos registrados',
      projects_categories: 'Proyectos y Categorías',
      btn_new_category: '+ Categoría',
      btn_new_folder: '+ Carpeta',
      btn_settings: 'Ajustes',
      search_placeholder: 'Filtrar tareas, #etiqueta o @carpeta...',
      stat_done: 'completadas',
      fast_message_add: 'Añadir Mensaje Rápido',
      input_placeholder: "Escribe un mensaje para añadir... (ej. 'Revisar informe #Trabajo @Alpha !high ^tomorrow')",
      btn_add_task: 'Añadir Tarea',
      folder_prefix: 'Carpeta: ',
      no_folder: 'Sin carpeta',
      no_category: 'Sin categoría',
      priority_prefix: 'Prioridad: ',
      no_due_date: 'Sin fecha',
      date_today: 'Hoy',
      date_tomorrow: 'Mañana',
      date_yesterday: 'Ayer',
      sort_by: 'Ordenar por:',
      sort_newest: 'Más recientes',
      sort_oldest: 'Más antiguas',
      sort_priority: 'Prioridad (Mayor a menor)',
      sort_due: 'Fecha (Más cercana)',
      sort_title: 'Alfabético (A-Z)',
      tab_all: 'Todas',
      tab_active: 'Activas',
      tab_completed: 'Completadas',
      empty_title: 'No se encontraron tareas',
      empty_desc: 'Prueba cambiando los filtros o escribe una nueva tarea arriba.',
      btn_write_task: 'Escribir una tarea',
      prio_urgent: 'Urgente',
      prio_normal: 'Normal',
      prio_low: 'Baja',
      general_categories: 'Categorías Generales (Sin carpeta)',
      add_category_inside: '+ Añadir Categoría',
      settings_title: 'Ajustes y Preferencias',
      settings_subtitle: 'Idioma, efectos de sonido y copias de seguridad',
      sec_profile: 'Tu nombre público',
      sec_profile_desc: 'Tu nombre mostrado en proyectos colaborativos, chat y tareas asignadas',
      sec_language: 'Idioma',
      sec_language_desc: 'Elige tu idioma de visualización',
      sec_sound: 'Efectos de Sonido',
      sec_sound_desc: 'Reproducir sonidos al interactuar y completar tareas',
      sound_enabled: 'Activado',
      sound_muted: 'Silenciado (Desactivado)',
      sec_backup: 'Copia de Seguridad y Restauración',
      sec_backup_desc: 'Exporta tus tareas en JSON o restaura una copia previa',
      btn_export: '📥 Exportar Espacio (JSON)',
      btn_import: '📤 Importar Espacio (JSON)',
      btn_add_sample_tasks: '➕ Añadir Tareas de Ejemplo',
      btn_reset: '➕ Añadir Tareas de Ejemplo',
      btn_done: 'Listo',
      modal_cat_new: 'Crear Nueva Categoría',
      modal_cat_edit: 'Editar Categoría',
      modal_cat_name: 'Nombre de Categoría',
      modal_cat_folder: 'Carpeta (Incluida dentro)',
      modal_cat_color: 'Color de Acento',
      modal_cat_icon: 'Icono',
      modal_cat_preview: 'Vista Previa',
      modal_folder_new: 'Crear Carpeta de Proyecto',
      modal_folder_edit: 'Editar Carpeta de Proyecto',
      modal_folder_name: 'Nombre de Carpeta',
      modal_folder_desc: 'Descripción Corta',
      modal_task_edit: 'Detalles de la Tarea',
      modal_task_title: 'Título de la Tarea',
      modal_task_notes: 'Notas / Contexto',
      modal_task_folder: 'Carpeta (Proyecto)',
      modal_task_category: 'Categoría',
      modal_task_priority: 'Prioridad',
      modal_task_due: 'Fecha de Vencimiento',
      modal_task_completed: 'Estado Completado',
      modal_task_completed_date: 'Fecha y Hora de Finalización',
      btn_delete_task: 'Eliminar Tarea',
      btn_save_changes: 'Guardar Cambios',
      btn_cancel: 'Cancelar',
      toast_task_added: '¡Tarea añadida a tu espacio!',
      toast_task_completed: 'Completada: ',
      toast_task_deleted: 'Tarea eliminada',
      toast_sound_on: 'Sonidos activados',
      toast_sound_off: 'Sonidos silenciados',
      toast_lang_changed: 'Idioma actualizado',
      btn_attach: 'Adjuntos',
      attach_drop_prompt: 'Adjunta imágenes o archivos (clic, arrastrar o pegar)',
      attach_count_label: 'adjuntos',
      btn_download: 'Descargar',
      toast_file_too_large: 'El archivo supera el límite de 10 MB:',
      btn_add_ai_project: 'Añadir IA',
      btn_ai_active: 'IA Activa',
      sec_ai_title: 'Asistente IA',
      sec_ai_desc: 'Elige una IA, pega 1 clave y pulsa Conectar — sin código ni terminal',
      ai_free_badge: 'Gratis',
      ai_paste_gemini_key: '1. Pega tu clave API de Gemini',
      ai_paste_claude_key: '1. Pega tu clave API de Claude',
      ai_paste_antigravity_key: '1. Pega tu clave API de Gemini (ejecuta Antigravity en el navegador)',
      ai_get_free_key: 'Obtener clave gratis',
      ai_get_api_key: 'Obtener clave API',
      btn_connect_ai: 'Conectar',
      ai_model_option: 'Modelo (selección automática)',
      ai_advanced_mcp_summary: 'Avanzado: Conectar agentes externos de escritorio / CLI (Opcional)',
      btn_ai_guide: 'Guía paso a paso',
      ai_guide_title: 'Cómo conectar IA — Guía paso a paso',
      ai_guide_subtitle: 'Conecta Gemini, Claude o Antigravity para hacer tareas y chatear en tus proyectos',
      btn_got_it: '¡Entendido!',
      ai_interact_toggle: 'Activar interacción IA (Hacer tareas y chat)',
      ai_autocomplete_toggle: 'Completar tareas automáticamente al terminar la IA',
      ai_working: 'IA trabajando...',
      ai_done_badge: 'IA lista',
      btn_run_ai: 'Ejecutar IA'
    },
    fr: {
      views_header: 'Vues',
      view_all: 'Toutes les tâches',
      view_today: "Aujourd'hui",
      view_important: 'Important',
      view_completed: 'Terminées',
      view_unassigned: 'Sans dossier',
      view_history: 'Historique',
      history_badge: "Journal d'Activité",
      history_desc: 'Chronologie des tâches, dossiers, catégories et collaborateurs dans vos projets',
      history_stat_total: 'Activité Totale',
      history_stat_added: 'Tâches Ajoutées',
      history_stat_completed: 'Tâches Terminées',
      history_stat_changes: 'Projet & Équipe',
      history_all: "Toute l'Activité",
      history_added: 'Ajoutées',
      history_completed: 'Terminées',
      history_filter_org: 'Dossiers & Catégories',
      history_filter_collab: 'Collaborateurs',
      history_all_folders: 'Tous les Dossiers & Projets',
      history_clear: "Effacer l'Historique",
      history_action_added: 'Ajoutée',
      history_action_completed: 'Terminée',
      history_action_cat_created: 'Catégorie Créée',
      history_action_cat_moved: 'Catégorie Déplacée',
      history_action_cat_removed: 'Catégorie Supprimée',
      history_action_folder_created: 'Dossier Créé',
      history_action_folder_removed: 'Dossier Supprimé',
      history_action_collab_joined: 'Collaborateur Rejoint',
      history_action_collab_kicked: 'Collaborateur Exclu',
      history_action_collab_left: 'Collaborateur Parti',
      history_removed_badge: 'Supprimée',
      history_empty_title: 'Aucune activité enregistrée',
      history_empty_desc: 'Les tâches, dossiers, catégories et événements collaborateurs apparaîtront ici.',
      toast_history_cleared: "Historique d'activité effacé",
      sec_history: "Historique d'Activité",
      sec_history_desc: 'Effacez la chronologie des tâches ajoutées et terminées',
      btn_clear_history: "Effacer l'Historique d'Activité",
      history_events_recorded: 'événements enregistrés',
      projects_categories: 'Projets & Catégories',
      btn_new_category: '+ Catégorie',
      btn_new_folder: '+ Dossier',
      btn_settings: 'Paramètres',
      search_placeholder: 'Filtrer tâches, #tag ou @dossier...',
      stat_done: 'faites',
      fast_message_add: 'Ajout Rapide de Message',
      input_placeholder: "Écrivez un message pour créer une tâche... (ex. 'Contrat #Travail @Alpha !high ^tomorrow')",
      btn_add_task: 'Ajouter Tâche',
      folder_prefix: 'Dossier : ',
      no_folder: 'Sans dossier',
      no_category: 'Sans catégorie',
      priority_prefix: 'Priorité : ',
      no_due_date: 'Aucune date',
      date_today: "Aujourd'hui",
      date_tomorrow: 'Demain',
      date_yesterday: 'Hier',
      sort_by: 'Trier par :',
      sort_newest: 'Plus récents',
      sort_oldest: 'Plus anciens',
      sort_priority: 'Priorité (Élevée à faible)',
      sort_due: 'Échéance (Prochaine)',
      sort_title: 'Alphabétique (A-Z)',
      tab_all: 'Toutes',
      tab_active: 'Actives',
      tab_completed: 'Terminées',
      empty_title: 'Aucune tâche trouvée',
      empty_desc: 'Modifiez vos filtres ou écrivez une nouvelle tâche.',
      btn_write_task: 'Écrire une tâche',
      prio_urgent: 'Urgent',
      prio_normal: 'Normal',
      prio_low: 'Basse',
      general_categories: 'Catégories Générales (Sans dossier)',
      add_category_inside: '+ Ajouter Catégorie',
      settings_title: 'Paramètres & Préférences',
      settings_subtitle: 'Langue, retour audio et sauvegardes',
      sec_profile: 'Votre nom affiché',
      sec_profile_desc: 'Votre nom affiché dans les projets collaboratifs, le chat et les tâches',
      sec_language: 'Langue',
      sec_language_desc: 'Choisissez votre langue d’affichage',
      sec_sound: 'Effets Sonores',
      sec_sound_desc: 'Activer les sons de confirmation et alertes',
      sound_enabled: 'Activé',
      sound_muted: 'Muet (Désactivé)',
      sec_backup: 'Sauvegarde & Restauration',
      sec_backup_desc: 'Exportez vos tâches en JSON ou restaurez un fichier',
      btn_export: '📥 Exporter l’Espace (JSON)',
      btn_import: '📤 Importer l’Espace (JSON)',
      btn_add_sample_tasks: '➕ Ajouter des Tâches d\'Exemple',
      btn_reset: '➕ Ajouter des Tâches d\'Exemple',
      btn_done: 'Terminé',
      modal_cat_new: 'Nouvelle Catégorie',
      modal_cat_edit: 'Modifier Catégorie',
      modal_cat_name: 'Nom de la Catégorie',
      modal_cat_folder: 'Dossier (Inclus dans)',
      modal_cat_color: 'Couleur d’Accent',
      modal_cat_icon: 'Icône',
      modal_cat_preview: 'Aperçu du Badge',
      modal_folder_new: 'Nouveau Dossier Projet',
      modal_folder_edit: 'Modifier Dossier Projet',
      modal_folder_name: 'Nom du Dossier',
      modal_folder_desc: 'Courte Description',
      modal_task_edit: 'Détails de la Tâche',
      modal_task_title: 'Titre de la Tâche',
      modal_task_notes: 'Notes / Contexte',
      modal_task_folder: 'Dossier (Projet)',
      modal_task_category: 'Catégorie',
      modal_task_priority: 'Priorité',
      modal_task_due: 'Date d’Échéance',
      modal_task_completed: 'Statut Terminé',
      modal_task_completed_date: 'Date et Heure de Réalisation',
      btn_delete_task: 'Supprimer Tâche',
      btn_save_changes: 'Enregistrer',
      btn_cancel: 'Annuler',
      toast_task_added: 'Tâche ajoutée à votre espace !',
      toast_task_completed: 'Terminée : ',
      toast_task_deleted: 'Tâche supprimée',
      toast_sound_on: 'Effets audio activés',
      toast_sound_off: 'Audio coupé',
      toast_lang_changed: 'Langue mise à jour',
      btn_attach: 'Pièces jointes',
      attach_drop_prompt: 'Joindre images ou fichiers (cliquer, glisser ou coller)',
      attach_count_label: 'pièces jointes',
      btn_download: 'Télécharger',
      toast_file_too_large: 'Le fichier dépasse la limite de 10 Mo :',
      btn_add_ai_project: 'Ajouter IA',
      btn_ai_active: 'IA Active',
      sec_ai_title: 'Assistant IA',
      sec_ai_desc: 'Choisissez une IA, collez 1 clé et cliquez sur Connecter — sans code ni terminal',
      ai_free_badge: 'Gratuit',
      ai_paste_gemini_key: '1. Collez votre clé API Gemini',
      ai_paste_claude_key: '1. Collez votre clé API Claude',
      ai_paste_antigravity_key: '1. Collez votre clé API Gemini (Antigravity dans le navigateur)',
      ai_get_free_key: 'Clé gratuite',
      ai_get_api_key: 'Obtenir une clé',
      btn_connect_ai: 'Connecter',
      ai_model_option: 'Modèle (sélection auto)',
      ai_advanced_mcp_summary: 'Avancé : Connecter des agents bureau / CLI externes (Optionnel)',
      btn_ai_guide: 'Guide étape par étape',
      ai_guide_title: 'Comment connecter l’IA — Guide étape par étape',
      ai_guide_subtitle: 'Connectez Gemini, Claude ou Antigravity pour automatiser vos tâches et discuter',
      btn_got_it: 'Compris !',
      ai_interact_toggle: "Activer l'interaction IA (Tâches auto & chat)",
      ai_autocomplete_toggle: "Marquer les tâches terminées quand l'IA a fini",
      ai_working: 'IA en cours...',
      ai_done_badge: 'IA terminée',
      btn_run_ai: 'Lancer IA'
    },
    de: {
      views_header: 'Ansichten',
      view_all: 'Alle Aufgaben',
      view_today: 'Heute',
      view_important: 'Wichtig',
      view_completed: 'Erledigt',
      view_unassigned: 'Kein Ordner',
      view_history: 'Verlauf',
      history_badge: 'Aktivitätsprotokoll',
      history_desc: 'Chronologischer Verlauf von Aufgaben, Ordnern, Kategorien und Mitarbeitern',
      history_stat_total: 'Gesamtaktivität',
      history_stat_added: 'Hinzugefügt',
      history_stat_completed: 'Erledigt',
      history_stat_changes: 'Projekt & Team',
      history_all: 'Alle Aktivitäten',
      history_added: 'Hinzugefügt',
      history_completed: 'Erledigt',
      history_filter_org: 'Ordner & Kategorien',
      history_filter_collab: 'Mitarbeiter',
      history_all_folders: 'Alle Ordner & Projekte',
      history_clear: 'Verlauf löschen',
      history_action_added: 'Hinzugefügt',
      history_action_completed: 'Erledigt',
      history_action_cat_created: 'Kategorie Erstellt',
      history_action_cat_moved: 'Kategorie Verschoben',
      history_action_cat_removed: 'Kategorie Gelöscht',
      history_action_folder_created: 'Ordner Erstellt',
      history_action_folder_removed: 'Ordner Gelöscht',
      history_action_collab_joined: 'Mitarbeiter Beigetreten',
      history_action_collab_kicked: 'Mitarbeiter Entfernt',
      history_action_collab_left: 'Mitarbeiter Verlassen',
      history_removed_badge: 'Gelöscht',
      history_empty_title: 'Noch keine Aktivität erfasst',
      history_empty_desc: 'Aufgaben, Ordner, Kategorien und Team-Aktivitäten erscheinen hier chronologisch.',
      toast_history_cleared: 'Aktivitätsverlauf gelöscht',
      sec_history: 'Aktivitätsverlauf',
      sec_history_desc: 'Lösche den aufgezeichneten Verlauf hinzugefügter und erledigter Aufgaben',
      btn_clear_history: 'Aktivitätsverlauf löschen',
      history_events_recorded: 'Ereignisse erfasst',
      projects_categories: 'Projekte & Kategorien',
      btn_new_category: '+ Kategorie',
      btn_new_folder: '+ Ordner',
      btn_settings: 'Einstellungen',
      search_placeholder: 'Aufgaben filtern, #Tag oder @Ordner...',
      stat_done: 'erledigt',
      fast_message_add: 'Schnelleingabe',
      input_placeholder: "Nachricht eingeben... (z.B. 'Bericht prüfen #Arbeit @Alpha !high ^tomorrow')",
      btn_add_task: 'Aufgabe Hinzufügen',
      folder_prefix: 'Ordner: ',
      no_folder: 'Kein Ordner',
      no_category: 'Keine Kategorie',
      priority_prefix: 'Priorität: ',
      no_due_date: 'Kein Datum',
      date_today: 'Heute',
      date_tomorrow: 'Morgen',
      date_yesterday: 'Gestern',
      sort_by: 'Sortieren nach:',
      sort_newest: 'Neueste zuerst',
      sort_oldest: 'Älteste zuerst',
      sort_priority: 'Priorität (Hoch nach Niedrig)',
      sort_due: 'Fälligkeit (Früheste)',
      sort_title: 'Alphabetisch (A-Z)',
      tab_all: 'Alle',
      tab_active: 'Aktiv',
      tab_completed: 'Erledigt',
      empty_title: 'Keine Aufgaben gefunden',
      empty_desc: 'Passe deine Filter an oder erstelle oben eine neue Aufgabe.',
      btn_write_task: 'Aufgabe schreiben',
      prio_urgent: 'Dringend',
      prio_normal: 'Normal',
      prio_low: 'Niedrig',
      general_categories: 'Allgemeine Kategorien (Kein Ordner)',
      add_category_inside: '+ Kategorie Hinzufügen',
      settings_title: 'Einstellungen & Präferenzen',
      settings_subtitle: 'Sprache, Töne und Datensicherung',
      sec_profile: 'Ihr Anzeigename',
      sec_profile_desc: 'Ihr Name in gemeinsamen Projekten, Chat und Aufgabenzuweisungen',
      sec_language: 'Sprache',
      sec_language_desc: 'Wähle deine bevorzugte Anzeigesprache',
      sec_sound: 'Soundeffekte',
      sec_sound_desc: 'Audiorückmeldung bei Aufgabenaktionen abspielen',
      sound_enabled: 'Aktiviert',
      sound_muted: 'Stummgeschaltet (Aus)',
      sec_backup: 'Datensicherung & Wiederherstellung',
      sec_backup_desc: 'Exportiere deinen Arbeitsbereich als JSON oder stelle Daten wieder her',
      btn_export: '📥 Arbeitsbereich Exportieren (JSON)',
      btn_import: '📤 Arbeitsbereich Importieren (JSON)',
      btn_add_sample_tasks: '➕ Beispieldaten Hinzufügen',
      btn_reset: '➕ Beispieldaten Hinzufügen',
      btn_done: 'Fertig',
      modal_cat_new: 'Neue Kategorie erstellen',
      modal_cat_edit: 'Kategorie bearbeiten',
      modal_cat_name: 'Kategoriename',
      modal_cat_folder: 'Ordner (Enthalten in)',
      modal_cat_color: 'Akzentfarbe wählen',
      modal_cat_icon: 'Icon wählen',
      modal_cat_preview: 'Vorschau-Badge',
      modal_folder_new: 'Neuen Projektordner erstellen',
      modal_folder_edit: 'Projektordner bearbeiten',
      modal_folder_name: 'Ordnername',
      modal_folder_desc: 'Kurzbeschreibung',
      modal_task_edit: 'Aufgabendetails bearbeiten',
      modal_task_title: 'Aufgabentitel',
      modal_task_notes: 'Notizen / Kontext',
      modal_task_folder: 'Ordner (Projekt)',
      modal_task_category: 'Kategorie',
      modal_task_priority: 'Priorität',
      modal_task_due: 'Fälligkeitsdatum',
      modal_task_completed: 'Erledigt-Status',
      modal_task_completed_date: 'Erledigt am',
      btn_delete_task: 'Aufgabe löschen',
      btn_save_changes: 'Änderungen speichern',
      btn_cancel: 'Abbrechen',
      toast_task_added: 'Aufgabe hinzugefügt!',
      toast_task_completed: 'Erledigt: ',
      toast_task_deleted: 'Aufgabe gelöscht',
      toast_sound_on: 'Audio eingeschaltet',
      toast_sound_off: 'Audio stummgeschaltet',
      toast_lang_changed: 'Sprache aktualisiert',
      btn_attach: 'Anhänge',
      attach_drop_prompt: 'Bilder oder Dateien anhängen (klicken, ziehen oder einfügen)',
      attach_count_label: 'Anhänge',
      btn_download: 'Herunterladen',
      toast_file_too_large: 'Datei überschreitet das 10-MB-Limit:',
      btn_add_ai_project: 'KI hinzufügen',
      btn_ai_active: 'KI aktiv',
      sec_ai_title: 'KI-Assistent',
      sec_ai_desc: 'KI wählen, 1 Schlüssel einfügen & Verbinden — ohne Code oder Terminal',
      ai_free_badge: 'Gratis',
      ai_paste_gemini_key: '1. Gemini-API-Schlüssel einfügen',
      ai_paste_claude_key: '1. Claude-API-Schlüssel einfügen',
      ai_paste_antigravity_key: '1. Gemini-API-Schlüssel einfügen (Antigravity im Browser)',
      ai_get_free_key: 'Gratis-Schlüssel',
      ai_get_api_key: 'API-Schlüssel holen',
      btn_connect_ai: 'Verbinden',
      ai_model_option: 'Modell (automatisch)',
      ai_advanced_mcp_summary: 'Erweitert: Externe Desktop-/CLI-Agenten verbinden (Optional)',
      btn_ai_guide: 'Schritt-für-Schritt-Anleitung',
      ai_guide_title: 'KI verbinden — Schritt-für-Schritt-Anleitung',
      ai_guide_subtitle: 'Verbinde Gemini, Claude oder Antigravity für automatische Aufgaben und Chat',
      btn_got_it: 'Verstanden!',
      ai_interact_toggle: 'KI-Interaktion aktivieren (Auto-Aufgaben & Chat)',
      ai_autocomplete_toggle: 'Aufgaben automatisch abschließen, wenn die KI fertig ist',
      ai_working: 'KI arbeitet...',
      ai_done_badge: 'KI fertig',
      btn_run_ai: 'KI starten'
    },
    ja: {
      views_header: '表示',
      view_all: 'すべてのタスク',
      view_today: '今日',
      view_important: '重要',
      view_completed: '完了済み',
      view_unassigned: 'フォルダなし',
      view_history: '履歴',
      history_badge: 'アクティビティ履歴',
      history_desc: 'タスク、フォルダ、カテゴリ、メンバー活動の時系列タイムライン',
      history_stat_total: '総アクティビティ',
      history_stat_added: '追加したタスク',
      history_stat_completed: '完了したタスク',
      history_stat_changes: 'プロジェクト・チーム',
      history_all: 'すべて',
      history_added: '追加',
      history_completed: '完了',
      history_filter_org: 'フォルダ・カテゴリ',
      history_filter_collab: 'メンバー',
      history_all_folders: 'すべてのフォルダ・プロジェクト',
      history_clear: '履歴をクリア',
      history_action_added: '追加',
      history_action_completed: '完了',
      history_action_cat_created: 'カテゴリ作成',
      history_action_cat_moved: 'カテゴリ移動',
      history_action_cat_removed: 'カテゴリ削除',
      history_action_folder_created: 'フォルダ作成',
      history_action_folder_removed: 'フォルダ削除',
      history_action_collab_joined: 'メンバー参加',
      history_action_collab_kicked: 'メンバー除名',
      history_action_collab_left: 'メンバー退出',
      history_removed_badge: '削除済み',
      history_empty_title: 'アクティビティ履歴はありません',
      history_empty_desc: 'タスク、フォルダ、カテゴリ、メンバーの活動が時系列で記録されます。',
      toast_history_cleared: '履歴をクリアしました',
      sec_history: 'アクティビティ履歴',
      sec_history_desc: '追加および完了したタスクの履歴ログを消去します',
      btn_clear_history: 'アクティビティ履歴をクリア',
      history_events_recorded: '件の履歴',
      projects_categories: 'プロジェクトとカテゴリ',
      btn_new_category: '+ カテゴリ',
      btn_new_folder: '+ フォルダ',
      btn_settings: '設定',
      search_placeholder: 'タスク、#タグ、@フォルダで検索...',
      stat_done: '完了',
      fast_message_add: 'クイックメッセージ追加',
      input_placeholder: "メッセージを入力してタスクを作成... (例: '資料作成 #仕事 @Alpha !high ^tomorrow')",
      btn_add_task: 'タスクを追加',
      folder_prefix: 'フォルダ: ',
      no_folder: 'フォルダなし',
      no_category: 'カテゴリなし',
      priority_prefix: '優先度: ',
      no_due_date: '期限なし',
      date_today: '今日',
      date_tomorrow: '明日',
      date_yesterday: '昨日',
      sort_by: '並び順:',
      sort_newest: '新しい順',
      sort_oldest: '古い順',
      sort_priority: '優先度順 (高→低)',
      sort_due: '期限順 (近い順)',
      sort_title: '五十音順 (A-Z)',
      tab_all: 'すべて',
      tab_active: '未完了',
      tab_completed: '完了済み',
      empty_title: 'タスクが見つかりません',
      empty_desc: '検索条件を変更するか、新しいタスクを追加してください。',
      btn_write_task: 'タスクを作成',
      prio_urgent: '緊急',
      prio_normal: '通常',
      prio_low: '低',
      general_categories: '一般カテゴリ (フォルダなし)',
      add_category_inside: '+ カテゴリ追加',
      settings_title: '設定 & 環境設定',
      settings_subtitle: '言語、サウンド、バックアップの管理',
      sec_profile: '表示名',
      sec_profile_desc: '共同プロジェクト、チャット、タスク割り当てで表示される名前',
      sec_language: '言語',
      sec_language_desc: '表示言語を選択してください',
      sec_sound: 'サウンド効果',
      sec_sound_desc: 'タスク作成や完了時の効果音を再生します',
      sound_enabled: '有効',
      sound_muted: 'ミュート (無効)',
      sec_backup: 'データのバックアップ & 復元',
      sec_backup_desc: 'JSONファイルにエクスポート、または以前のバックアップから復元します',
      btn_export: '📥 ワークスペースをエクスポート (JSON)',
      btn_import: '📤 ワークスペースをインポート (JSON)',
      btn_add_sample_tasks: '➕ サンプルタスクを追加',
      btn_reset: '➕ サンプルタスクを追加',
      btn_done: '完了',
      modal_cat_new: '新しいカテゴリを作成',
      modal_cat_edit: 'カテゴリを編集',
      modal_cat_name: 'カテゴリ名',
      modal_cat_folder: '所属フォルダ',
      modal_cat_color: 'アクセントカラー',
      modal_cat_icon: 'アイコン',
      modal_cat_preview: 'バッジのプレビュー',
      modal_folder_new: 'プロジェクトフォルダを作成',
      modal_folder_edit: 'プロジェクトフォルダを編集',
      modal_folder_name: 'フォルダ名',
      modal_folder_desc: '説明 (任意)',
      modal_task_edit: 'タスクの詳細編集',
      modal_task_title: 'タスク名',
      modal_task_notes: 'メモ / 詳細',
      modal_task_folder: 'フォルダ (プロジェクト)',
      modal_task_category: 'カテゴリ',
      modal_task_priority: '優先度',
      modal_task_due: '期限日',
      modal_task_completed: '完了ステータス',
      modal_task_completed_date: '完了日時',
      btn_delete_task: 'タスクを削除',
      btn_save_changes: '変更を保存',
      btn_cancel: 'キャンセル',
      toast_task_added: 'タスクを追加しました！',
      toast_task_completed: '完了: ',
      toast_task_deleted: 'タスクを削除しました',
      toast_sound_on: '効果音をオンにしました',
      toast_sound_off: '効果音をミュートしました',
      toast_lang_changed: '言語を変更しました',
      btn_attach: '添付ファイル',
      attach_drop_prompt: '画像やファイルを添付（クリック・ドロップ・貼り付け）',
      attach_count_label: '件の添付',
      btn_download: 'ダウンロード',
      toast_file_too_large: 'ファイルが10MBの上限を超えています:',
      btn_add_ai_project: 'AIを追加',
      btn_ai_active: 'AI有効',
      sec_ai_title: 'AIアシスタント',
      sec_ai_desc: 'AIを選び、キーを1つ貼り付けて「接続」するだけ（コマンド不要）',
      ai_free_badge: '無料',
      ai_paste_gemini_key: '1. Gemini APIキーを貼り付け',
      ai_paste_claude_key: '1. Claude APIキーを貼り付け',
      ai_paste_antigravity_key: '1. Gemini APIキーを貼り付け（ブラウザでAntigravityを実行）',
      ai_get_free_key: '無料キーを取得',
      ai_get_api_key: 'APIキーを取得',
      btn_connect_ai: '接続',
      ai_model_option: 'モデル（自動選択）',
      ai_advanced_mcp_summary: '詳細設定：外部デスクトップ / CLIエージェント連携（任意）',
      btn_ai_guide: '接続ガイド',
      ai_guide_title: 'AI接続のステップバイステップガイド',
      ai_guide_subtitle: 'Gemini・Claude・Antigravityを接続してタスク自動実行やチャットを利用',
      btn_got_it: 'OK！',
      ai_interact_toggle: 'AI連携を有効にする（タスク自動実行・チャット）',
      ai_autocomplete_toggle: 'AIの完了時にタスクを自動で完了にする',
      ai_working: 'AI処理中...',
      ai_done_badge: 'AI完了',
      btn_run_ai: 'AI実行'
    },
    zh: {
      views_header: '视图',
      view_all: '所有任务',
      view_today: '今天',
      view_important: '重要',
      view_completed: '已完成',
      view_unassigned: '无文件夹',
      view_history: '历史记录',
      history_badge: '活动日志',
      history_desc: '按时间顺序查看任务、文件夹、分类及协作成员活动记录',
      history_stat_total: '总活动数',
      history_stat_added: '已添加任务',
      history_stat_completed: '已完成任务',
      history_stat_changes: '项目与团队',
      history_all: '全部活动',
      history_added: '已添加',
      history_completed: '已完成',
      history_filter_org: '文件夹与分类',
      history_filter_collab: '协作成员',
      history_all_folders: '所有文件夹与项目',
      history_clear: '清空历史',
      history_action_added: '已添加',
      history_action_completed: '已完成',
      history_action_cat_created: '新建分类',
      history_action_cat_moved: '移动分类',
      history_action_cat_removed: '删除分类',
      history_action_folder_created: '新建文件夹',
      history_action_folder_removed: '删除文件夹',
      history_action_collab_joined: '成员加入',
      history_action_collab_kicked: '成员被移出',
      history_action_collab_left: '成员离开',
      history_removed_badge: '已删除',
      history_empty_title: '暂无活动记录',
      history_empty_desc: '任务、文件夹、分类和协作成员动态将按时间顺序显示在这里。',
      toast_history_cleared: '历史记录已清空',
      sec_history: '活动历史记录',
      sec_history_desc: '清空已记录的任务添加与完成时间线',
      btn_clear_history: '清空活动历史记录',
      history_events_recorded: '条记录',
      projects_categories: '项目与分类',
      btn_new_category: '+ 分类',
      btn_new_folder: '+ 文件夹',
      btn_settings: '设置',
      search_placeholder: '搜索任务、#标签或@文件夹...',
      stat_done: '完成',
      fast_message_add: '快速智能添加',
      input_placeholder: "输入自然语言添加任务... (例如: '审查合同 #工作 @Alpha !high ^tomorrow')",
      btn_add_task: '添加任务',
      folder_prefix: '文件夹: ',
      no_folder: '无文件夹',
      no_category: '无分类',
      priority_prefix: '优先级: ',
      no_due_date: '无截止日期',
      date_today: '今天',
      date_tomorrow: '明天',
      date_yesterday: '昨天',
      sort_by: '排序:',
      sort_newest: '最新创建',
      sort_oldest: '最早创建',
      sort_priority: '优先级 (由高到低)',
      sort_due: '截止日期 (最近)',
      sort_title: '字母顺序 (A-Z)',
      tab_all: '全部',
      tab_active: '未完成',
      tab_completed: '已完成',
      empty_title: '未找到任务',
      empty_desc: '请尝试更换筛选条件或在上方添加新任务。',
      btn_write_task: '创建新任务',
      prio_urgent: '紧急',
      prio_normal: '普通',
      prio_low: '低',
      general_categories: '常规分类 (无文件夹)',
      add_category_inside: '+ 添加分类',
      settings_title: '设置与偏好',
      settings_subtitle: '管理语言、音效与数据备份',
      sec_profile: '您的显示名称',
      sec_profile_desc: '在协作项目、聊天和任务分配中显示的名称',
      sec_language: '界面语言',
      sec_language_desc: '选择您偏好的显示语言',
      sec_sound: '操作音效',
      sec_sound_desc: '添加、完成或删除任务时播放音频反馈',
      sound_enabled: '已开启',
      sound_muted: '已静音 (关闭)',
      sec_backup: '数据备份与恢复',
      sec_backup_desc: '导出任务数据至JSON文件，或从备份恢复',
      btn_export: '📥 导出工作区 (JSON)',
      btn_import: '📤 导入工作区 (JSON)',
      btn_add_sample_tasks: '➕ 添加示例任务',
      btn_reset: '➕ 添加示例任务',
      btn_done: '完成',
      modal_cat_new: '创建新分类',
      modal_cat_edit: '编辑分类',
      modal_cat_name: '分类名称',
      modal_cat_folder: '所属文件夹',
      modal_cat_color: '强调颜色',
      modal_cat_icon: '图标',
      modal_cat_preview: '徽章预览',
      modal_folder_new: '创建项目文件夹',
      modal_folder_edit: '编辑项目文件夹',
      modal_folder_name: '文件夹名称',
      modal_folder_desc: '简要说明',
      modal_task_edit: '编辑任务详情',
      modal_task_title: '任务标题',
      modal_task_notes: '备注与上下文',
      modal_task_folder: '文件夹 (项目)',
      modal_task_category: '分类',
      modal_task_priority: '优先级',
      modal_task_due: '截止日期',
      modal_task_completed: '完成状态',
      modal_task_completed_date: '完成日期与时间',
      btn_delete_task: '删除任务',
      btn_save_changes: '保存更改',
      btn_cancel: '取消',
      toast_task_added: '已添加任务到工作区！',
      toast_task_completed: '已完成: ',
      toast_task_deleted: '任务已删除',
      toast_sound_on: '操作音效已开启',
      toast_sound_off: '操作音效已静音',
      toast_lang_changed: '语言设置已更新',
      btn_attach: '附件',
      attach_drop_prompt: '添加图片或文件（点击、拖放或粘贴）',
      attach_count_label: '个附件',
      btn_download: '下载',
      toast_file_too_large: '文件超过 10 MB 限制：',
      btn_add_ai_project: '添加 AI',
      btn_ai_active: 'AI 已启用',
      sec_ai_title: 'AI 助手',
      sec_ai_desc: '选择 AI，粘贴 1 个密钥并点击连接 — 无需代码或终端',
      ai_free_badge: '免费',
      ai_paste_gemini_key: '1. 粘贴您的 Gemini API 密钥',
      ai_paste_claude_key: '1. 粘贴您的 Claude API 密钥',
      ai_paste_antigravity_key: '1. 粘贴您的 Gemini API 密钥（在浏览器中运行 Antigravity）',
      ai_get_free_key: '获取免费密钥',
      ai_get_api_key: '获取 API 密钥',
      btn_connect_ai: '连接',
      ai_model_option: '模型（自动选择）',
      ai_advanced_mcp_summary: '高级：连接外部桌面 / CLI 代理（可选）',
      btn_ai_guide: '分步指南',
      ai_guide_title: '如何连接 AI — 分步指南',
      ai_guide_subtitle: '连接 Gemini、Claude 或 Antigravity 自动完成任务并在项目中聊天',
      btn_got_it: '知道了！',
      ai_interact_toggle: '启用 AI 交互（自动执行任务与 AI 聊天）',
      ai_autocomplete_toggle: 'AI 完成后自动将任务标记为已完成',
      ai_working: 'AI 处理中...',
      ai_done_badge: 'AI 已完成',
      btn_run_ai: '运行 AI'
    },
    pt: {
      views_header: 'Visualizações',
      view_all: 'Todas as Tarefas',
      view_today: 'Hoje',
      view_important: 'Importante',
      view_completed: 'Concluídas',
      view_unassigned: 'Sem Pasta',
      view_history: 'Histórico',
      history_badge: 'Registro de Atividades',
      history_desc: 'Linha do tempo cronológica de tarefas, pastas, categorias e colaboradores',
      history_stat_total: 'Atividade Total',
      history_stat_added: 'Tarefas Adicionadas',
      history_stat_completed: 'Tarefas Concluídas',
      history_stat_changes: 'Projeto e Equipe',
      history_all: 'Toda a Atividade',
      history_added: 'Adicionadas',
      history_completed: 'Concluídas',
      history_filter_org: 'Pastas e Categorias',
      history_filter_collab: 'Colaboradores',
      history_all_folders: 'Todas as Pastas e Projetos',
      history_clear: 'Limpar Histórico',
      history_action_added: 'Adicionada',
      history_action_completed: 'Concluída',
      history_action_cat_created: 'Categoria Criada',
      history_action_cat_moved: 'Categoria Movida',
      history_action_cat_removed: 'Categoria Removida',
      history_action_folder_created: 'Pasta Criada',
      history_action_folder_removed: 'Pasta Removida',
      history_action_collab_joined: 'Colaborador Entrou',
      history_action_collab_kicked: 'Colaborador Removido',
      history_action_collab_left: 'Colaborador Saiu',
      history_removed_badge: 'Removida',
      history_empty_title: 'Nenhuma atividade registrada ainda',
      history_empty_desc: 'Tarefas, pastas, categorias e eventos de colaboradores aparecerão aqui em ordem cronológica.',
      toast_history_cleared: 'Histórico de atividades limpo',
      sec_history: 'Histórico de Atividades',
      sec_history_desc: 'Limpe o registro cronológico de tarefas adicionadas e concluídas',
      btn_clear_history: 'Limpar Histórico de Atividades',
      history_events_recorded: 'eventos registrados',
      projects_categories: 'Projetos e Categorias',
      btn_new_category: '+ Categoria',
      btn_new_folder: '+ Pasta',
      btn_settings: 'Configurações',
      search_placeholder: 'Filtrar tarefas, #tag ou @pasta...',
      stat_done: 'concluídas',
      fast_message_add: 'Adição Rápida',
      input_placeholder: "Digite uma mensagem para criar uma tarefa... (ex: 'Revisar contrato #Trabalho @Alpha !high ^tomorrow')",
      btn_add_task: 'Adicionar Tarefa',
      folder_prefix: 'Pasta: ',
      no_folder: 'Sem pasta',
      no_category: 'Sem categoria',
      priority_prefix: 'Prioridade: ',
      no_due_date: 'Sem prazo',
      date_today: 'Hoje',
      date_tomorrow: 'Amanhã',
      date_yesterday: 'Ontem',
      sort_by: 'Ordenar por:',
      sort_newest: 'Mais recentes',
      sort_oldest: 'Mais antigas',
      sort_priority: 'Prioridade (Alta para Baixa)',
      sort_due: 'Prazo (Mais próximo)',
      sort_title: 'Alfabética (A-Z)',
      tab_all: 'Todas',
      tab_active: 'Ativas',
      tab_completed: 'Concluídas',
      empty_title: 'Nenhuma tarefa encontrada',
      empty_desc: 'Ajuste seus filtros ou crie uma nova tarefa acima.',
      btn_write_task: 'Criar uma tarefa',
      prio_urgent: 'Urgente',
      prio_normal: 'Normal',
      prio_low: 'Baixa',
      general_categories: 'Categorias Gerais (Sem pasta)',
      add_category_inside: '+ Adicionar Categoria',
      settings_title: 'Configurações & Preferências',
      settings_subtitle: 'Idioma, efeitos sonoros e backups',
      sec_profile: 'Seu nome de exibição',
      sec_profile_desc: 'Seu nome exibido em projetos colaborativos, chat e atribuições de tarefas',
      sec_language: 'Idioma',
      sec_language_desc: 'Escolha seu idioma de exibição',
      sec_sound: 'Efeitos Sonoros',
      sec_sound_desc: 'Tocar sons para cliques e conclusão de tarefas',
      sound_enabled: 'Ativado',
      sound_muted: 'Silenciado (Desativado)',
      sec_backup: 'Backup e Restauração',
      sec_backup_desc: 'Exporte para arquivo JSON ou restaure um backup',
      btn_export: '📥 Exportar Espaço (JSON)',
      btn_import: '📤 Importar Espaço (JSON)',
      btn_add_sample_tasks: '➕ Adicionar Tarefas de Exemplo',
      btn_reset: '➕ Adicionar Tarefas de Exemplo',
      btn_done: 'Concluído',
      modal_cat_new: 'Criar Nova Categoria',
      modal_cat_edit: 'Editar Categoria',
      modal_cat_name: 'Nome da Categoria',
      modal_cat_folder: 'Pasta (Incluída em)',
      modal_cat_color: 'Cor de Destaque',
      modal_cat_icon: 'Ícone',
      modal_cat_preview: 'Prévia do Selo',
      modal_folder_new: 'Criar Pasta de Projeto',
      modal_folder_edit: 'Editar Pasta de Projeto',
      modal_folder_name: 'Nome da Pasta',
      modal_folder_desc: 'Descrição Breve',
      modal_task_edit: 'Editar Detalhes da Tarefa',
      modal_task_title: 'Título da Tarefa',
      modal_task_notes: 'Notas / Contexto',
      modal_task_folder: 'Pasta (Projeto)',
      modal_task_category: 'Categoria',
      modal_task_priority: 'Prioridade',
      modal_task_due: 'Data de Vencimento',
      modal_task_completed: 'Status de Conclusão',
      modal_task_completed_date: 'Data e Hora da Conclusão',
      btn_delete_task: 'Excluir Tarefa',
      btn_save_changes: 'Salvar Alterações',
      btn_cancel: 'Cancelar',
      toast_task_added: 'Tarefa adicionada ao seu espaço!',
      toast_task_completed: 'Concluída: ',
      toast_task_deleted: 'Tarefa excluída',
      toast_sound_on: 'Sons ativados',
      toast_sound_off: 'Sons silenciados',
      toast_lang_changed: 'Idioma atualizado',
      btn_attach: 'Anexos',
      attach_drop_prompt: 'Anexe imagens ou arquivos (clique, arraste ou cole)',
      attach_count_label: 'anexos',
      btn_download: 'Baixar',
      toast_file_too_large: 'Arquivo excede o limite de 10 MB:',
      btn_add_ai_project: 'Adicionar IA',
      btn_ai_active: 'IA Ativa',
      sec_ai_title: 'Assistente de IA',
      sec_ai_desc: 'Escolha uma IA, cole 1 chave e clique em Conectar — sem código nem terminal',
      ai_free_badge: 'Grátis',
      ai_paste_gemini_key: '1. Cole sua chave de API do Gemini',
      ai_paste_claude_key: '1. Cole sua chave de API do Claude',
      ai_paste_antigravity_key: '1. Cole sua chave de API do Gemini (Antigravity no navegador)',
      ai_get_free_key: 'Obter chave grátis',
      ai_get_api_key: 'Obter chave de API',
      btn_connect_ai: 'Conectar',
      ai_model_option: 'Modelo (automático)',
      ai_advanced_mcp_summary: 'Avançado: Conectar agentes externos desktop / CLI (Opcional)',
      btn_ai_guide: 'Guia passo a passo',
      ai_guide_title: 'Como conectar IA — Guia passo a passo',
      ai_guide_subtitle: 'Conecte Gemini, Claude ou Antigravity para executar tarefas e conversar',
      btn_got_it: 'Entendi!',
      ai_interact_toggle: 'Ativar interação com IA (Tarefas e Chat)',
      ai_autocomplete_toggle: 'Concluir tarefas automaticamente quando a IA terminar',
      ai_working: 'IA trabalhando...',
      ai_done_badge: 'IA concluída',
      btn_run_ai: 'Executar IA'
    }
  };

  function t(key) {
    const lang = state.language || 'en';
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key] !== undefined) {
      return TRANSLATIONS[lang][key];
    }
    if (TRANSLATIONS['en'] && TRANSLATIONS['en'][key] !== undefined) {
      return TRANSLATIONS['en'][key];
    }
    return key;
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      el.textContent = t(k);
    });

    if (dom.taskSearchInput) {
      dom.taskSearchInput.placeholder = t('search_placeholder');
    }
    if (dom.taskMessageInput) {
      dom.taskMessageInput.placeholder = t('input_placeholder');
    }

    // Sort selector options
    if (dom.taskSortSelect) {
      const opts = dom.taskSortSelect.options;
      if (opts.length >= 5) {
        opts[0].textContent = t('sort_newest');
        opts[1].textContent = t('sort_oldest');
        opts[2].textContent = t('sort_priority');
        opts[3].textContent = t('sort_due');
        opts[4].textContent = t('sort_title');
      }
    }
  }


  // Official Special Color for Collaborative Projects: Electric Cyan
  const COLLAB_PROJECT_COLOR = '#06b6d4';

  function isFolderCollaborative(folder) {
    if (!folder) return false;
    return folder.isCollaborative === true;
  }

  const PRESET_COLORS = [
    '#6366f1', // Indigo
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#f43f5e', // Rose
    '#f59e0b', // Amber
    '#10b981', // Emerald
    '#06b6d4', // Cyan
    '#3b82f6', // Blue
    '#84cc16', // Lime
    '#a855f7', // Purple
  ];

  const PRESET_ICONS = [
    '📁', '💼', '🚀', '🎯', '💡', '🔥', '⭐', '💻', 
    '🎨', '📊', '🛒', '🌱', '🏠', '⚡', '📝', '🔒'
  ];

  const DEFAULT_FOLDERS = [
    {
      id: 'folder-general',
      name: 'General Tasks',
      desc: 'Quick day-to-day items and quick inbox',
      color: '#6366f1',
      icon: '📁',
      isCollaborative: false,
      createdAt: Date.now() - 36000000
    },
    {
      id: 'folder-alpha',
      name: 'Website Redesign',
      desc: 'Project Alpha redesign and frontend build',
      color: '#6366f1',
      icon: '💻',
      isCollaborative: false,
      createdAt: Date.now() - 25000000
    },
    {
      id: 'folder-marketing',
      name: 'Marketing Launch',
      desc: 'Quarterly campaigns, brand outreach and ads',
      color: '#f59e0b',
      icon: '🚀',
      isCollaborative: false,
      createdAt: Date.now() - 15000000
    },
    {
      id: 'folder-personal',
      name: 'Personal Life',
      desc: 'Health, family, home, errands',
      color: '#10b981',
      icon: '🌱',
      isCollaborative: false,
      createdAt: Date.now() - 5000000
    }
  ];

  const DEFAULT_CATEGORIES = [
    { id: 'cat-work', name: 'Work', color: '#6366f1', icon: '💼', folderId: 'folder-general' },
    { id: 'cat-urgent', name: 'Urgent', color: '#f43f5e', icon: '🔥', folderId: 'folder-general' },
    { id: 'cat-design', name: 'Design', color: '#ec4899', icon: '🎨', folderId: 'folder-alpha' },
    { id: 'cat-ideas', name: 'Ideas', color: '#8b5cf6', icon: '💡', folderId: 'folder-alpha' },
    { id: 'cat-health', name: 'Health', color: '#10b981', icon: '🌱', folderId: 'folder-personal' },
    { id: 'cat-finance', name: 'Finance', color: '#f59e0b', icon: '📊', folderId: 'folder-marketing' }
  ];

  // ==========================================
  // DATE HELPERS (Local Calendar Formatting)
  // ==========================================
  function getLocalDateString(d = new Date()) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getOffsetDateString(daysOffset = 0) {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    return getLocalDateString(d);
  }

  function formatForDateTimeLocal(timestamp) {
    if (!timestamp) return '';
    const d = new Date(timestamp);
    const pad = num => String(num).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  const DEFAULT_TASKS = [
    {
      id: 'task-1',
      title: 'Review new landing page designs with Kevin',
      notes: 'Check responsive typography on mobile and hero gradient alignment.',
      folderId: 'folder-alpha',
      categoryId: 'cat-design',
      priority: 'high',
      dueDate: getOffsetDateString(1), // Tomorrow
      completed: false,
      completedAt: null,
      starred: true,
      createdAt: Date.now() - 7200000
    },
    {
      id: 'task-2',
      title: 'Prepare budget breakdown for Q4 ad campaign',
      notes: 'Include Google Search Ads and LinkedIn sponsored updates.',
      folderId: 'folder-marketing',
      categoryId: 'cat-finance',
      priority: 'medium',
      dueDate: getOffsetDateString(2),
      completed: false,
      completedAt: null,
      starred: false,
      createdAt: Date.now() - 5000000
    },
    {
      id: 'task-3',
      title: 'Draft email blast announcing upcoming feature release',
      notes: 'Include screenshot teasers and CTA to beta signups.',
      folderId: 'folder-marketing',
      categoryId: 'cat-work',
      priority: 'high',
      dueDate: getOffsetDateString(0), // Today
      completed: false,
      completedAt: null,
      starred: true,
      createdAt: Date.now() - 3600000
    },
    {
      id: 'task-4',
      title: 'Pick up groceries & green tea on way home',
      notes: 'Olive oil, sourdough bread, almond milk, organic greens.',
      folderId: 'folder-personal',
      categoryId: 'cat-health',
      priority: 'low',
      dueDate: getOffsetDateString(0),
      completed: true,
      completedAt: Date.now() - 1800000,
      starred: false,
      createdAt: Date.now() - 3600000
    },
    {
      id: 'task-5',
      title: 'Brainstorm brand mascot & logo animations',
      notes: 'Look at Lottie micro-animations and SVG paths for header icon.',
      folderId: null,
      categoryId: null,
      priority: 'medium',
      dueDate: '',
      completed: false,
      completedAt: null,
      starred: false,
      createdAt: Date.now() - 900000
    }
  ];

  // ==========================================
  // 2. STATE MANAGEMENT
  // ==========================================
  let state = {
    folders: [],
    categories: [],
    tasks: [],
    history: [],
    historyClearedAt: 0,
    historyFilter: 'all', // 'all' | 'added' | 'completed'
    historyFolderId: '',
    collapsedFolders: {},
    activeView: { type: 'all', id: null }, // type: 'all' | 'today' | 'important' | 'completed' | 'unassigned' | 'folder' | 'category'
    filterState: 'all', // 'all' | 'active' | 'completed'
    searchQuery: '',
    sortBy: 'created-desc',
    soundEnabled: true,
    language: 'en',
    // Entry bar current picks (allow No Folder & No Category):
    inviteModalFolderId: null,
    activeCollabFolderId: null,
    isChatOpen: false,
    personalAiChat: [],
    personalAiChatResetAt: 0,
    chatLastReadAt: {},
    entry: {
      folderId: '',
      categoryId: '',
      priority: 'medium',
      dueDate: '',
      attachments: []
    }
  };

  const PERSONAL_AI_CHAT_KEY = 'tasker_up_personal_ai_chat_v1';
  const PERSONAL_AI_RESET_KEY = 'tasker_up_personal_ai_reset_v1';
  const CHAT_READ_KEY = 'tasker_up_chat_read_v1';
  let editingTaskAttachments = [];
  let removedEditAttachmentIds = [];
  let lastTypingFolderId = null;
  let activeMcpClient = 'antigravity';
  let activeGuideMcpClient = 'antigravity';

  // ==========================================
  // 3. AUDIO SYNTHESIZER (WEB AUDIO API)
  // ==========================================
  const SoundFX = {
    audioCtx: null,
    init() {
      if (!this.audioCtx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContext();
      }
    },
    playTone(freq, type, duration, gainVal = 0.08) {
      if (!state.soundEnabled) return;
      try {
        this.init();
        if (!this.audioCtx) return;
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(gainVal, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + duration);
      } catch (e) {
        // Audio might be blocked by browser policy until interaction
      }
    },
    playSweep(startFreq, endFreq, type, duration, gainVal = 0.08) {
      if (!state.soundEnabled) return;
      try {
        this.init();
        if (!this.audioCtx) return;
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(20, startFreq), this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), this.audioCtx.currentTime + duration);
        gain.gain.setValueAtTime(gainVal, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + duration);
      } catch (e) {}
    },
    add() {
      // Pleasant bubbly pop
      this.playTone(520, 'sine', 0.12, 0.08);
      setTimeout(() => this.playTone(780, 'sine', 0.16, 0.07), 60);
    },
    complete() {
      // Reward chime chord
      this.playTone(523.25, 'triangle', 0.25, 0.08); // C5
      setTimeout(() => this.playTone(659.25, 'triangle', 0.25, 0.08), 80); // E5
      setTimeout(() => this.playTone(783.99, 'triangle', 0.35, 0.09), 160); // G5
      setTimeout(() => this.playTone(1046.50, 'triangle', 0.45, 0.1), 240); // C6
    },
    uncomplete() {
      this.playTone(440, 'sine', 0.15, 0.05);
    },
    click() {
      this.playTone(600, 'sine', 0.05, 0.03);
    },
    delete() {
      this.playTone(320, 'sine', 0.15, 0.07);
      setTimeout(() => this.playTone(220, 'sine', 0.2, 0.06), 70);
    },
    error() {
      this.playTone(220, 'sawtooth', 0.15, 0.08);
      setTimeout(() => this.playTone(180, 'sawtooth', 0.2, 0.08), 80);
    },
    chatSend() {
      // Crisp upward whoosh pop
      this.playSweep(420, 880, 'sine', 0.1, 0.07);
      setTimeout(() => this.playTone(1050, 'sine', 0.08, 0.05), 45);
    },
    chatReceive() {
      // Cheerful marimba two-note chime (F#5, B5)
      this.playTone(739.99, 'triangle', 0.15, 0.08);
      setTimeout(() => this.playTone(987.77, 'triangle', 0.22, 0.08), 85);
    },
    newChat() {
      // Shimmering sparkle chord celebrating fresh chat
      this.playTone(659.25, 'triangle', 0.15, 0.06);
      setTimeout(() => this.playTone(830.61, 'triangle', 0.15, 0.07), 70);
      setTimeout(() => this.playTone(987.77, 'triangle', 0.2, 0.07), 140);
      setTimeout(() => this.playTone(1318.51, 'triangle', 0.3, 0.08), 210);
    },
    collabOn() {
      // Cyber activation chime
      this.playSweep(320, 640, 'triangle', 0.15, 0.08);
      setTimeout(() => this.playTone(880, 'triangle', 0.2, 0.09), 110);
      setTimeout(() => this.playTone(1174.66, 'sine', 0.28, 0.08), 190);
    },
    collabOff() {
      // Gentle power down sweep
      this.playSweep(660, 320, 'sine', 0.18, 0.06);
    },
    folderSwitch() {
      // Light tactile navigation tick
      this.playTone(780, 'sine', 0.04, 0.03);
    },
    modalOpen() {
      // Airy soft rising whoosh
      this.playSweep(280, 560, 'sine', 0.09, 0.04);
    },
    modalClose() {
      // Gentle settling pop
      this.playSweep(500, 260, 'sine', 0.08, 0.035);
    },
    chipSelect() {
      // Snappy filter tick
      this.playTone(960, 'sine', 0.035, 0.03);
    },
    celebrate() {
      // Victory fanfare chord
      this.playTone(523.25, 'triangle', 0.2, 0.08);
      setTimeout(() => this.playTone(659.25, 'triangle', 0.2, 0.08), 90);
      setTimeout(() => this.playTone(783.99, 'triangle', 0.2, 0.08), 180);
      setTimeout(() => this.playTone(1046.50, 'triangle', 0.35, 0.1), 270);
      setTimeout(() => this.playTone(1318.51, 'triangle', 0.45, 0.09), 380);
    }
  };

  // ==========================================
  // 4. STORAGE HELPERS & DELETED FOLDERS TOMBSTONES
  // ==========================================
  const DELETED_FOLDERS_KEY = 'tasker_deleted_folder_ids';

  function markFolderAsDeleted(folderId) {
    if (!folderId) return;
    try {
      const stored = localStorage.getItem(DELETED_FOLDERS_KEY);
      const list = stored ? JSON.parse(stored) : [];
      if (!list.includes(folderId)) {
        list.push(folderId);
        localStorage.setItem(DELETED_FOLDERS_KEY, JSON.stringify(list));
      }
    } catch (e) {}
  }

  function isFolderDeleted(folderId) {
    if (!folderId) return false;
    try {
      const stored = localStorage.getItem(DELETED_FOLDERS_KEY);
      const list = stored ? JSON.parse(stored) : [];
      return list.includes(folderId);
    } catch (e) {
      return false;
    }
  }

  function unmarkFolderAsDeleted(folderId) {
    if (!folderId) return;
    try {
      const stored = localStorage.getItem(DELETED_FOLDERS_KEY);
      const list = stored ? JSON.parse(stored) : [];
      const updated = list.filter(id => id !== folderId);
      localStorage.setItem(DELETED_FOLDERS_KEY, JSON.stringify(updated));
    } catch (e) {}
  }

  function loadInitialState() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        state.folders = Array.isArray(parsed.folders)
          ? parsed.folders.filter(f => f && !isFolderDeleted(f.id))
          : DEFAULT_FOLDERS.filter(f => !isFolderDeleted(f.id));
        state.categories = Array.isArray(parsed.categories) ? parsed.categories : DEFAULT_CATEGORIES;
        state.tasks = Array.isArray(parsed.tasks) ? parsed.tasks : [];
        state.historyClearedAt = typeof parsed.historyClearedAt === 'number' ? parsed.historyClearedAt : 0;
        state.history = Array.isArray(parsed.history) ? parsed.history : [];

        // Ensure categories have folderId property assigned
        state.categories.forEach(c => {
          if (c.folderId === undefined) {
            if (c.id === 'cat-design' || c.id === 'cat-ideas') c.folderId = 'folder-alpha';
            else if (c.id === 'cat-finance') c.folderId = 'folder-marketing';
            else if (c.id === 'cat-health') c.folderId = 'folder-personal';
            else if (c.id === 'cat-work' || c.id === 'cat-urgent') c.folderId = 'folder-general';
            else c.folderId = null;
          }
        });

        // Ensure folders have collaboration structures
        state.folders.forEach(f => ensureFolderCollaboration(f));

        // Sanitize sample projects: remove unwanted default collaboration
        state.folders.forEach(f => {
          if (!f) return;
          const isSample = ['folder-general', 'folder-alpha', 'folder-marketing', 'folder-personal'].includes(f.id);
          const hasExternalMembers = Array.isArray(f.members) && f.members.some(m => m.role === 'member' && m.email && m.email !== 'alex.dev@gmail.com');
          if (isSample && !hasExternalMembers && !f.isJoined) {
            f.isCollaborative = false;
            if (f.color === COLLAB_PROJECT_COLOR) {
              f.color = '#6366f1';
            }
          }
        });

        // Clean out fake demo tasks that had member activity glow
        state.tasks.forEach(t => {
          if (t && t.completedBy && t.completedBy.email === 'alex.dev@gmail.com') {
            delete t.memberCompleted;
            delete t.completedBy;
          }
        });
      } else {
        state.folders = JSON.parse(JSON.stringify(DEFAULT_FOLDERS)).filter(f => !isFolderDeleted(f.id));
        state.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
        state.tasks = [];
        state.folders.forEach(f => {
          f.isCollaborative = false;
          ensureFolderCollaboration(f);
        });
        saveState();
      }
    } catch (err) {
      console.error('Failed to load state from localStorage', err);
      state.folders = JSON.parse(JSON.stringify(DEFAULT_FOLDERS)).filter(f => !isFolderDeleted(f.id));
      state.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
      state.tasks = [];
    }

    const soundSetting = localStorage.getItem(SOUND_KEY);
    if (soundSetting !== null) {
      state.soundEnabled = soundSetting === 'true';
    }

    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang && TRANSLATIONS[savedLang]) {
      state.language = savedLang;
    }

    try {
      const pChat = localStorage.getItem(PERSONAL_AI_CHAT_KEY);
      state.personalAiChat = pChat ? JSON.parse(pChat) : [];
      if (window.TaskerAI && window.TaskerAI.isMcpBridgeActive && window.TaskerAI.isMcpBridgeActive()) {
        state.personalAiChat = stripStaleAiHintMessages(state.personalAiChat);
      }
    } catch (e) {
      state.personalAiChat = [];
    }
    try {
      state.personalAiChatResetAt = Number(localStorage.getItem(PERSONAL_AI_RESET_KEY)) || 0;
    } catch (e) {
      state.personalAiChatResetAt = 0;
    }
    try {
      const rMap = localStorage.getItem(CHAT_READ_KEY);
      state.chatLastReadAt = rMap ? JSON.parse(rMap) : {};
    } catch (e) {
      state.chatLastReadAt = {};
    }

    // Allow No Folder & No Category (validate only if set)
    if (state.entry.folderId && !state.folders.some(f => f.id === state.entry.folderId)) {
      state.entry.folderId = '';
    }
    if (state.entry.categoryId && !state.categories.some(c => c.id === state.entry.categoryId)) {
      state.entry.categoryId = '';
    }

    syncHistoryFromTasks();
  }

  function saveState(skipCloud = false, immediateCloud = false) {
    try {
      const payload = {
        folders: state.folders,
        categories: state.categories,
        tasks: state.tasks,
        history: state.history,
        historyClearedAt: state.historyClearedAt || 0
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

      if (!skipCloud && window.CloudSync) {
        if (typeof window.CloudSync.queueCloudSave === 'function') {
          window.CloudSync.queueCloudSave(payload, immediateCloud);
        }
        syncNowToMcp();
        if (typeof window.CloudSync.syncCollaborativeProject === 'function') {
          state.folders.forEach(f => {
            if (isFolderCollaborative(f)) {
              const fTasks = state.tasks.filter(t => t && t.folderId === f.id);
              const fCats = state.categories.filter(c => c && c.folderId === f.id);
              window.CloudSync.syncCollaborativeProject(f, fTasks, fCats);
            }
          });
        }
      }
    } catch (e) {
      console.error('Storage write error', e);
    }
  }

  // ==========================================
  // 5. NATURAL LANGUAGE & SMART MESSAGE PARSER
  // ==========================================
  /**
   * Parses conversational input like:
   * "Finish pitch deck for investors #Work @Client Alpha !high ^tomorrow"
   * Extracts tags:
   *   #tag -> Category name (finds or creates)
   *   @folder -> Folder name (finds or creates)
   *   !high / !medium / !low / !urgent / !p1 -> Priority
   *   ^today / ^tomorrow / ^friday / ^YYYY-MM-DD -> Due date
   */
  function parseConversationalMessage(rawInput) {
    let text = rawInput.trim();
    let detectedCategory = null;
    let detectedFolder = null;
    let detectedPriority = null;
    let detectedDueDate = null;

    // 1. Detect Priority (!high, !medium, !low, !urgent, !p1, !p2, !p3)
    const priorityRegex = /(?:^|\s)!([a-zA-Z0-9]+)/gi;
    text = text.replace(priorityRegex, (match, p) => {
      const pLower = p.toLowerCase();
      if (['high', 'urgent', 'p1', 'crit', 'critical'].includes(pLower)) {
        detectedPriority = 'high';
      } else if (['med', 'medium', 'p2', 'norm', 'normal'].includes(pLower)) {
        detectedPriority = 'medium';
      } else if (['low', 'p3', 'minor'].includes(pLower)) {
        detectedPriority = 'low';
      }
      return '';
    });

  function parseDueDateToken(token) {
    if (!token) return null;
    const t = token.toLowerCase().trim();
    if (t === 'today' || t === 'tonight') return getOffsetDateString(0);
    if (t === 'tomorrow' || t === 'tmrw') return getOffsetDateString(1);
    if (t === 'yesterday') return getOffsetDateString(-1);

    const weekdays = {
      sun: 0, sunday: 0,
      mon: 1, monday: 1,
      tue: 2, tuesday: 2,
      wed: 3, wednesday: 3,
      thu: 4, thursday: 4,
      fri: 5, friday: 5,
      sat: 6, saturday: 6
    };

    if (weekdays[t] !== undefined) {
      const targetDay = weekdays[t];
      const today = new Date();
      const currentDay = today.getDay();
      let diff = (targetDay - currentDay + 7) % 7;
      if (diff === 0) diff = 7; // Next occurrence
      const d = new Date();
      d.setDate(today.getDate() + diff);
      return getLocalDateString(d);
    }

    // YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t;

    // MM/DD or MM/DD/YYYY
    const slashMatch = t.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
    if (slashMatch) {
      const year = slashMatch[3] ? (slashMatch[3].length === 2 ? '20' + slashMatch[3] : slashMatch[3]) : new Date().getFullYear();
      const month = String(slashMatch[1]).padStart(2, '0');
      const day = String(slashMatch[2]).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }

    return null;
  }

  // 2. Detect Due Date:
  // Pattern A: Tagged: ^today, ^tomorrow, ^friday, ^2026-10-25, due:today, due:friday
  const taggedDueRegex = /(?:^|\s)(?:\^|due:)([a-zA-Z0-9\/\-_]+)/gi;
  text = text.replace(taggedDueRegex, (match, d) => {
    const parsed = parseDueDateToken(d);
    if (parsed) {
      detectedDueDate = parsed;
      return '';
    }
    return match;
  });

  // Pattern B: Natural phrasing: "due today", "due tomorrow", "due friday", "by tomorrow", "by monday"
  if (!detectedDueDate) {
    const naturalDueRegex = /(?:^|\s)(?:due|by)\s+(today|tomorrow|tmrw|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday|mon|tue|wed|thu|fri|sat|sun|\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)(?=\s|$|[.,!?])/gi;
    text = text.replace(naturalDueRegex, (match, d) => {
      const parsed = parseDueDateToken(d);
      if (parsed) {
        detectedDueDate = parsed;
        return '';
      }
      return match;
    });
  }

    // 3. Detect Folder (@folderName or @"project name") — Unicode aware
    const folderRegex = /(?:^|\s)@(?:"([^"]+)"|([\p{L}\p{N}_-]+))/gu;
    text = text.replace(folderRegex, (match, quoted, word) => {
      const name = (quoted || word).trim();
      if (name) {
        detectedFolder = name;
      }
      return '';
    });

    // 4. Detect Category (#categoryName or #"category name") — Unicode aware
    const catRegex = /(?:^|\s)#(?:"([^"]+)"|([\p{L}\p{N}_-]+))/gu;
    text = text.replace(catRegex, (match, quoted, word) => {
      const name = (quoted || word).trim();
      if (name) {
        detectedCategory = name;
      }
      return '';
    });

    // Clean remaining task title
    const cleanTitle = text.replace(/\s+/g, ' ').trim();

    return {
      title: cleanTitle || rawInput.trim(),
      folderName: detectedFolder,
      categoryName: detectedCategory,
      priority: detectedPriority,
      dueDate: detectedDueDate
    };
  }

  // ==========================================
  // 6. DOM ELEMENTS CACHE
  // ==========================================
  const dom = {
    // Mobile
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileStatsBtn: document.getElementById('mobileStatsBtn'),
    sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
    sidebar: document.getElementById('sidebar'),

    // Sidebar lists
    systemViewsList: document.getElementById('systemViewsList'),
    foldersList: document.getElementById('foldersList'),
    categoriesList: document.getElementById('categoriesList'),
    countAll: document.getElementById('count-all'),
    countToday: document.getElementById('count-today'),
    countImportant: document.getElementById('count-important'),
    countCompleted: document.getElementById('count-completed'),
    countUnassigned: document.getElementById('count-unassigned'),
    countHistory: document.getElementById('count-history'),

    // Sidebar buttons
    openNewFolderModalBtn: document.getElementById('openNewFolderModalBtn'),
    openNewCategoryModalBtn: document.getElementById('openNewCategoryModalBtn'),
    openSettingsSidebarBtn: document.getElementById('openSettingsSidebarBtn'),
    openSettingsTopBtn: document.getElementById('openSettingsTopBtn'),

    // Top bar & Project Collaboration
    currentViewBadge: document.getElementById('currentViewBadge'),
    currentViewTitle: document.getElementById('currentViewTitle'),
    currentViewDescription: document.getElementById('currentViewDescription'),
    projectCollabHeaderActions: document.getElementById('projectCollabHeaderActions'),
    toggleCollabBtn: document.getElementById('toggleCollabBtn'),
    toggleCollabIcon: document.getElementById('toggleCollabIcon'),
    toggleCollabText: document.getElementById('toggleCollabText'),
    toggleProjectAiBtn: document.getElementById('toggleProjectAiBtn'),
    toggleProjectAiText: document.getElementById('toggleProjectAiText'),
    viewHeaderInviteBtn: document.getElementById('viewHeaderInviteBtn'),
    viewHeaderChatBtn: document.getElementById('viewHeaderChatBtn'),
    viewHeaderChatCount: document.getElementById('viewHeaderChatCount'),
    collaboratorAvatarStack: document.getElementById('collaboratorAvatarStack'),

    // Project Properties Modal Collaboration Section
    folderCollabSection: document.getElementById('folderCollabSection'),
    openInviteFromPropertiesBtn: document.getElementById('openInviteFromPropertiesBtn'),
    folderMembersPreview: document.getElementById('folderMembersPreview'),

    // Invite & Collaborator Management Modal
    taskSearchInput: document.getElementById('taskSearchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    statsPillText: document.getElementById('statsPillText'),
    headerProgressArc: document.getElementById('headerProgressArc'),

    // Conversational Quick Add Card
    quickEntryCard: document.getElementById('quickEntryCard'),
    quickEntryForm: document.getElementById('quickEntryForm'),
    taskMessageInput: document.getElementById('taskMessageInput'),
    entryAttachBtn: document.getElementById('entryAttachBtn'),
    entryAttachmentInput: document.getElementById('entryAttachmentInput'),
    entryAttachmentsPreview: document.getElementById('entryAttachmentsPreview'),
    voiceInputBtn: document.getElementById('voiceInputBtn'),
    submitTaskBtn: document.getElementById('submitTaskBtn'),

    // Chips & Popovers
    entryFolderBtn: document.getElementById('entryFolderBtn'),
    entryFolderIcon: document.getElementById('entryFolderIcon'),
    entryFolderLabel: document.getElementById('entryFolderLabel'),
    entryFolderDropdown: document.getElementById('entryFolderDropdown'),

    entryCategoryBtn: document.getElementById('entryCategoryBtn'),
    entryCategoryDot: document.getElementById('entryCategoryDot'),
    entryCategoryLabel: document.getElementById('entryCategoryLabel'),
    entryCategoryDropdown: document.getElementById('entryCategoryDropdown'),

    entryPriorityBtn: document.getElementById('entryPriorityBtn'),
    entryPriorityDot: document.getElementById('entryPriorityDot'),
    entryPriorityLabel: document.getElementById('entryPriorityLabel'),
    entryPriorityDropdown: document.getElementById('entryPriorityDropdown'),

    metaDateWrap: document.querySelector('.meta-date-wrap'),
    entryDueDateBtn: document.getElementById('entryDueDateBtn'),
    entryDueDateInput: document.getElementById('entryDueDateInput'),
    entryDueDateLabel: document.getElementById('entryDueDateLabel'),
    clearEntryDueDateBtn: document.getElementById('clearEntryDueDateBtn'),
    quickAddCatShortcutBtn: document.getElementById('quickAddCatShortcutBtn'),

    // Strip controls & filters
    activeFilterTags: document.getElementById('activeFilterTags'),
    taskSortSelect: document.getElementById('taskSortSelect'),
    viewAllStateBtn: document.getElementById('viewAllStateBtn'),
    viewActiveStateBtn: document.getElementById('viewActiveStateBtn'),
    viewCompletedStateBtn: document.getElementById('viewCompletedStateBtn'),

    // Task List Container & Main Sections
    quickEntrySection: document.getElementById('quickEntrySection'),
    taskControlsStrip: document.getElementById('taskControlsStrip'),
    taskListSection: document.getElementById('taskListSection'),
    taskListContainer: document.getElementById('taskListContainer'),
    emptyState: document.getElementById('emptyState'),
    emptyStateAddBtn: document.getElementById('emptyStateAddBtn'),

    // Activity History View
    historySection: document.getElementById('historySection'),
    historyStatTotal: document.getElementById('historyStatTotal'),
    historyStatAdded: document.getElementById('historyStatAdded'),
    historyStatCompleted: document.getElementById('historyStatCompleted'),
    historyStatChanges: document.getElementById('historyStatChanges'),
    historyFilterTabs: document.getElementById('historyFilterTabs'),
    historyFolderFilter: document.getElementById('historyFolderFilter'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    historyTimelineContainer: document.getElementById('historyTimelineContainer'),
    historyEmptyState: document.getElementById('historyEmptyState'),

    // Category Modal
    categoryModal: document.getElementById('categoryModal'),
    categoryModalTitle: document.getElementById('categoryModalTitle'),
    closeCategoryModalBtn: document.getElementById('closeCategoryModalBtn'),
    cancelCategoryModalBtn: document.getElementById('cancelCategoryModalBtn'),
    categoryForm: document.getElementById('categoryForm'),
    editCategoryId: document.getElementById('editCategoryId'),
    categoryNameInput: document.getElementById('categoryNameInput'),
    categoryFolderSelect: document.getElementById('categoryFolderSelect'),
    categoryColorPicker: document.getElementById('categoryColorPicker'),
    categoryIconPicker: document.getElementById('categoryIconPicker'),
    categoryPreviewPill: document.getElementById('categoryPreviewPill'),

    // Folder Modal
    folderModal: document.getElementById('folderModal'),
    folderModalTitle: document.getElementById('folderModalTitle'),
    closeFolderModalBtn: document.getElementById('closeFolderModalBtn'),
    cancelFolderModalBtn: document.getElementById('cancelFolderModalBtn'),
    folderForm: document.getElementById('folderForm'),
    editFolderId: document.getElementById('editFolderId'),
    folderNameInput: document.getElementById('folderNameInput'),
    folderDescInput: document.getElementById('folderDescInput'),
    folderIsCollabCheckbox: document.getElementById('folderIsCollabCheckbox'),
    folderColorPicker: document.getElementById('folderColorPicker'),
    folderIconPicker: document.getElementById('folderIconPicker'),

    // Task Edit Modal
    taskEditModal: document.getElementById('taskEditModal'),
    closeTaskEditModalBtn: document.getElementById('closeTaskEditModalBtn'),
    cancelTaskEditModalBtn: document.getElementById('cancelTaskEditModalBtn'),
    taskEditForm: document.getElementById('taskEditForm'),
    editTaskId: document.getElementById('editTaskId'),
    editTaskTitleInput: document.getElementById('editTaskTitleInput'),
    editTaskNotesInput: document.getElementById('editTaskNotesInput'),
    editTaskAttachmentsGroup: document.getElementById('editTaskAttachmentsGroup'),
    editTaskAttachmentDropzone: document.getElementById('editTaskAttachmentDropzone'),
    editTaskAttachmentInput: document.getElementById('editTaskAttachmentInput'),
    editTaskAttachmentsList: document.getElementById('editTaskAttachmentsList'),
    editTaskFolderSelect: document.getElementById('editTaskFolderSelect'),
    editTaskCategorySelect: document.getElementById('editTaskCategorySelect'),
    editTaskPrioritySelect: document.getElementById('editTaskPrioritySelect'),
    editTaskDueDateInput: document.getElementById('editTaskDueDateInput'),
    editTaskCompletedSection: document.getElementById('editTaskCompletedSection'),
    editTaskCompletedCheckbox: document.getElementById('editTaskCompletedCheckbox'),
    editTaskCompletedDateGroup: document.getElementById('editTaskCompletedDateGroup'),
    editTaskCompletedDateInput: document.getElementById('editTaskCompletedDateInput'),
    deleteTaskFromEditBtn: document.getElementById('deleteTaskFromEditBtn'),

    // Settings Modal & Preferences
    settingsModal: document.getElementById('settingsModal'),
    closeSettingsModalBtn: document.getElementById('closeSettingsModalBtn'),
    doneSettingsModalBtn: document.getElementById('doneSettingsModalBtn'),
    settingsUserNameInput: document.getElementById('settingsUserNameInput'),
    saveUserNameBtn: document.getElementById('saveUserNameBtn'),
    settingsLanguageSelect: document.getElementById('settingsLanguageSelect'),
    settingsSoundToggle: document.getElementById('settingsSoundToggle'),
    settingsSoundStatusLabel: document.getElementById('settingsSoundStatusLabel'),
    settingsSoundIcon: document.getElementById('settingsSoundIcon'),
    settingsAiInteractToggle: document.getElementById('settingsAiInteractToggle'),
    settingsAiStatusLabel: document.getElementById('settingsAiStatusLabel'),
    settingsAiAutoCompleteToggle: document.getElementById('settingsAiAutoCompleteToggle'),
    aiConnectionStatusPill: document.getElementById('aiConnectionStatusPill'),
    aiProviderPills: document.getElementById('aiProviderPills'),
    settingsAiProviderSelect: document.getElementById('settingsAiProviderSelect'),
    aiPanelGemini: document.getElementById('aiPanelGemini'),
    aiPanelClaude: document.getElementById('aiPanelClaude'),
    aiPanelAntigravity: document.getElementById('aiPanelAntigravity'),
    antigravityMcpBanner: document.getElementById('antigravityMcpBanner'),
    settingsGeminiKeyInput: document.getElementById('settingsGeminiKeyInput'),
    settingsGeminiModelInput: document.getElementById('settingsGeminiModelInput'),
    testGeminiKeyBtn: document.getElementById('testGeminiKeyBtn'),
    settingsClaudeKeyInput: document.getElementById('settingsClaudeKeyInput'),
    settingsClaudeModelInput: document.getElementById('settingsClaudeModelInput'),
    testClaudeKeyBtn: document.getElementById('testClaudeKeyBtn'),
    settingsAntigravityKeyInput: document.getElementById('settingsAntigravityKeyInput'),
    connectAntigravityBrowserBtn: document.getElementById('connectAntigravityBrowserBtn'),
    antigravityBridgeDetails: document.getElementById('antigravityBridgeDetails'),
    settingsAntigravityUrlInput: document.getElementById('settingsAntigravityUrlInput'),
    settingsAntigravityTokenInput: document.getElementById('settingsAntigravityTokenInput'),
    testAntigravityBtn: document.getElementById('testAntigravityBtn'),
    settingsAiTestResult: document.getElementById('settingsAiTestResult'),
    mcpAdvancedDetails: document.getElementById('mcpAdvancedDetails'),
    openAiGuideBtn: document.getElementById('openAiGuideBtn'),
    openAiGuideFromInviteBtn: document.getElementById('openAiGuideFromInviteBtn'),
    aiGuideModal: document.getElementById('aiGuideModal'),
    closeAiGuideBtn: document.getElementById('closeAiGuideBtn'),
    doneAiGuideBtn: document.getElementById('doneAiGuideBtn'),
    aiGuideOpenSettingsBtn: document.getElementById('aiGuideOpenSettingsBtn'),
    aiGuideTabs: document.getElementById('aiGuideTabs'),
    aiGuidePanelQuick: document.getElementById('aiGuidePanelQuick'),
    aiGuidePanelMcp: document.getElementById('aiGuidePanelMcp'),
    aiGuidePanelSdk: document.getElementById('aiGuidePanelSdk'),
    generateMcpKeyBtn: document.getElementById('generateMcpKeyBtn'),
    revokeMcpKeyBtn: document.getElementById('revokeMcpKeyBtn'),
    mcpKeyDisplayRow: document.getElementById('mcpKeyDisplayRow'),
    mcpApiKeyDisplay: document.getElementById('mcpApiKeyDisplay'),
    copyMcpKeyBtn: document.getElementById('copyMcpKeyBtn'),
    mcpClientTabs: document.getElementById('mcpClientTabs'),
    mcpConfigPreview: document.getElementById('mcpConfigPreview'),
    copyMcpConfigBtn: document.getElementById('copyMcpConfigBtn'),
    mcpPromptPreview: document.getElementById('mcpPromptPreview'),
    copyMcpPromptBtn: document.getElementById('copyMcpPromptBtn'),
    guideMcpPromptTabs: document.getElementById('guideMcpPromptTabs'),
    guideMcpPromptPreview: document.getElementById('guideMcpPromptPreview'),
    guideCopyMcpPromptBtn: document.getElementById('guideCopyMcpPromptBtn'),
    inviteAiTeammateCard: document.getElementById('inviteAiTeammateCard'),
    inviteAiStatusDesc: document.getElementById('inviteAiStatusDesc'),
    modalProjectAiProviderSelect: document.getElementById('modalProjectAiProviderSelect'),
    modalToggleProjectAiBtn: document.getElementById('modalToggleProjectAiBtn'),
    chatAiModeBtn: document.getElementById('chatAiModeBtn'),
    settingsHistoryCountLabel: document.getElementById('settingsHistoryCountLabel'),
    settingsClearHistoryBtn: document.getElementById('settingsClearHistoryBtn'),
    exportDataBtn: document.getElementById('exportDataBtn'),
    importDataFileInput: document.getElementById('importDataFileInput'),
    resetDemoDataBtn: document.getElementById('resetDemoDataBtn'),

    // Collaborators & Whitelist Modal
    inviteMemberModal: document.getElementById('inviteMemberModal'),
    inviteModalTitle: document.getElementById('inviteModalTitle'),
    inviteModalSubtitle: document.getElementById('inviteModalSubtitle'),
    closeInviteModalBtn: document.getElementById('closeInviteModalBtn'),
    doneInviteModalBtn: document.getElementById('doneInviteModalBtn'),
    projectInviteLinkInput: document.getElementById('projectInviteLinkInput'),
    copyInviteLinkBtn: document.getElementById('copyInviteLinkBtn'),
    whitelistEmailForm: document.getElementById('whitelistEmailForm') || document.getElementById('inviteMemberForm'),
    whitelistEmailInput: document.getElementById('whitelistEmailInput') || document.getElementById('inviteEmailInput'),
    whitelistRoleSelect: document.getElementById('whitelistRoleSelect') || document.getElementById('inviteRoleSelect'),
    addWhitelistBtn: document.getElementById('addWhitelistBtn'),
    inviteMemberForm: document.getElementById('whitelistEmailForm') || document.getElementById('inviteMemberForm'),
    inviteEmailInput: document.getElementById('whitelistEmailInput') || document.getElementById('inviteEmailInput'),
    inviteRoleSelect: document.getElementById('whitelistRoleSelect') || document.getElementById('inviteRoleSelect'),
    projectMembersList: document.getElementById('projectMembersList'),
    modalMembersCountBadge: document.getElementById('modalMembersCountBadge'),

    // Accept Invite Modal
    acceptInviteModal: document.getElementById('acceptInviteModal'),
    acceptProjectTitle: document.getElementById('acceptProjectTitle'),
    acceptProjectDesc: document.getElementById('acceptProjectDesc'),
    acceptFolderName: document.getElementById('acceptFolderName'),
    acceptProjectIcon: document.getElementById('acceptProjectIcon'),
    acceptHostName: document.getElementById('acceptHostName'),
    acceptRoleBadge: document.getElementById('acceptRoleBadge'),
    acceptMemberNameInput: document.getElementById('acceptMemberNameInput'),
    acceptMemberEmailInput: document.getElementById('acceptMemberEmailInput'),
    acceptInviteErrorBox: document.getElementById('acceptInviteErrorBox'),
    acceptPkgDetails: document.getElementById('acceptPkgDetails'),
    acceptPkgSummary: document.getElementById('acceptPkgSummary'),
    confirmAcceptInviteBtn: document.getElementById('confirmAcceptInviteBtn'),
    declineInviteBtn: document.getElementById('declineInviteBtn'),

    // Project Chat
    projectChatWidget: document.getElementById('projectChatWidget'),
    chatFloatingBtn: document.getElementById('chatFloatingBtn'),
    chatFloatingLabel: document.getElementById('chatFloatingLabel'),
    chatUnreadDot: document.getElementById('chatUnreadDot'),
    chatWindow: document.getElementById('chatWindow'),
    chatProjectTitle: document.getElementById('chatProjectTitle'),
    chatMembersOnline: document.getElementById('chatMembersOnline'),
    newChatBtn: document.getElementById('newChatBtn'),
    minimizeChatBtn: document.getElementById('minimizeChatBtn'),
    closeChatBtn: document.getElementById('closeChatBtn'),
    chatUserIdentity: document.getElementById('chatUserIdentity'),
    chatMessages: document.getElementById('chatMessages'),
    chatMessageForm: document.getElementById('chatMessageForm'),
    chatMessageInput: document.getElementById('chatMessageInput'),
    chatSendBtn: document.getElementById('chatSendBtn'),
    chatTypingRow: document.getElementById('chatTypingRow'),
    chatTypingSender: document.getElementById('chatTypingSender'),

    // Toasts
    toastContainer: document.getElementById('toastContainer')
  };

  // Temporary modal selection state
  let selectedModalColor = PRESET_COLORS[0];
  let selectedModalIcon = PRESET_ICONS[0];

  // ==========================================
  // 7. TOAST NOTIFICATIONS
  // ==========================================
  function showToast(message, type = 'info', options = null) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'warning') icon = '⚠️';
    if (type === 'error') icon = '🛑';

    const iconEl = document.createElement('span');
    iconEl.textContent = icon;
    const msgEl = document.createElement('span');
    msgEl.textContent = message;
    toast.appendChild(iconEl);
    toast.appendChild(msgEl);

    let dismissed = false;
    const dismissToast = () => {
      if (dismissed) return;
      dismissed = true;
      toast.style.transition = 'all 0.3s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      setTimeout(() => toast.remove(), 300);
    };

    if (options && options.actionLabel && typeof options.onAction === 'function') {
      const actBtn = document.createElement('button');
      actBtn.type = 'button';
      actBtn.className = 'toast-undo-btn';
      actBtn.textContent = options.actionLabel;
      let fired = false;
      actBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (fired) return;
        fired = true;
        options.onAction();
        dismissToast();
      });
      toast.appendChild(actBtn);
    }

    dom.toastContainer.appendChild(toast);
    const duration = (options && Number(options.duration)) || 3200;
    setTimeout(dismissToast, duration);
  }

  // ==========================================
  // 7B. ACTIVITY HISTORY ENGINE
  // ==========================================

  function toEpochMs(val) {
    if (!val) return 0;
    if (typeof val === 'number') return val;
    if (typeof val.toMillis === 'function') return val.toMillis();
    const num = new Date(val).getTime();
    return isNaN(num) ? 0 : num;
  }

  function recordHistoryEvent(action, task, actorOverride = null, timestampOverride = null) {
    if (!task || !task.id || (action !== 'added' && action !== 'completed')) return;
    if (!Array.isArray(state.history)) state.history = [];

    const folder = task.folderId ? state.folders.find(f => f && f.id === task.folderId) : null;
    const cat = task.categoryId ? state.categories.find(c => c && c.id === task.categoryId) : null;
    const actor = actorOverride || (action === 'completed' ? task.completedBy : task.createdBy) || null;
    const ts = toEpochMs(timestampOverride) ||
               (action === 'completed' ? toEpochMs(task.completedAt) : toEpochMs(task.createdAt)) ||
               Date.now();

    const existing = state.history.find(h => h && h.taskId === task.id && h.action === action);
    if (existing) {
      existing.taskTitle = task.title || existing.taskTitle;
      existing.folderId = task.folderId || null;
      existing.folderName = folder ? folder.name : existing.folderName;
      existing.folderIcon = folder ? folder.icon : existing.folderIcon;
      existing.folderColor = folder ? (isFolderCollaborative(folder) ? COLLAB_PROJECT_COLOR : folder.color) : existing.folderColor;
      existing.categoryId = task.categoryId || null;
      existing.categoryName = cat ? cat.name : existing.categoryName;
      existing.categoryIcon = cat ? cat.icon : existing.categoryIcon;
      existing.categoryColor = cat ? cat.color : existing.categoryColor;
      existing.priority = task.priority || existing.priority || 'medium';
      if (action === 'completed') {
        existing.timestamp = ts;
        if (actor) {
          existing.actorName = actor.name || existing.actorName;
          existing.actorEmail = actor.email || existing.actorEmail;
          existing.actorRole = actor.role || existing.actorRole;
        }
      }
      return;
    }

    const entry = {
      id: 'hist-' + ts + '-' + Math.random().toString(36).substr(2, 5),
      action,
      taskId: task.id,
      taskTitle: task.title || 'Untitled Task',
      folderId: task.folderId || null,
      folderName: folder ? folder.name : null,
      folderIcon: folder ? (folder.icon || '📁') : null,
      folderColor: folder ? (isFolderCollaborative(folder) ? COLLAB_PROJECT_COLOR : (folder.color || '#6366f1')) : null,
      categoryId: task.categoryId || null,
      categoryName: cat ? cat.name : null,
      categoryIcon: cat ? (cat.icon || '🏷️') : null,
      categoryColor: cat ? (cat.color || '#6366f1') : null,
      priority: task.priority || 'medium',
      actorName: actor ? (actor.name || null) : null,
      actorEmail: actor ? (actor.email || null) : null,
      actorRole: actor ? (actor.role || null) : null,
      timestamp: ts,
      recordedAt: Date.now()
    };

    state.history.unshift(entry);
  }

  function removeCompletionHistoryForTask(taskId) {
    if (!taskId || !Array.isArray(state.history)) return;
    state.history = state.history.filter(h => !(h && h.taskId === taskId && h.action === 'completed'));
  }

  function updateHistoryTaskMetadata(task) {
    if (!task || !task.id || !Array.isArray(state.history)) return;
    const folder = task.folderId ? state.folders.find(f => f && f.id === task.folderId) : null;
    const cat = task.categoryId ? state.categories.find(c => c && c.id === task.categoryId) : null;

    state.history.forEach(h => {
      if (h && h.taskId === task.id) {
        h.taskTitle = task.title || h.taskTitle;
        h.folderId = task.folderId || null;
        h.folderName = folder ? folder.name : null;
        h.folderIcon = folder ? (folder.icon || '📁') : null;
        h.folderColor = folder ? (isFolderCollaborative(folder) ? COLLAB_PROJECT_COLOR : (folder.color || '#6366f1')) : null;
        h.categoryId = task.categoryId || null;
        h.categoryName = cat ? cat.name : null;
        h.categoryIcon = cat ? (cat.icon || '🏷️') : null;
        h.categoryColor = cat ? (cat.color || '#6366f1') : null;
        h.priority = task.priority || h.priority || 'medium';
      }
    });
  }

  const SYSTEM_HISTORY_ACTIONS = [
    'category_created',
    'category_moved',
    'category_removed',
    'folder_created',
    'folder_removed',
    'collaborator_joined',
    'collaborator_left'
  ];

  function getHistoryEntryKey(h) {
    if (!h || !h.action) return null;
    if (h.dedupeKey) return h.dedupeKey;
    if (h.taskId && (h.action === 'added' || h.action === 'completed')) {
      return h.taskId + ':' + h.action;
    }
    return h.id || null;
  }

  function recordSystemHistoryEvent(action, opts = {}) {
    if (!SYSTEM_HISTORY_ACTIONS.includes(action)) return;
    if (!Array.isArray(state.history)) state.history = [];

    const ts = toEpochMs(opts.timestamp) || Date.now();
    if (opts.timestamp && state.historyClearedAt && ts <= state.historyClearedAt) {
      return;
    }

    if (opts.dedupeKey) {
      const existing = state.history.find(h => h && h.dedupeKey === opts.dedupeKey);
      if (existing) return;
    }

    const folder = opts.folder || (opts.folderId ? state.folders.find(f => f && f.id === opts.folderId) : null);
    const cat = opts.category || (opts.categoryId ? state.categories.find(c => c && c.id === opts.categoryId) : null);
    const fromFolder = opts.fromFolder || (opts.fromFolderId ? state.folders.find(f => f && f.id === opts.fromFolderId) : null);
    const toFolder = opts.toFolder || (opts.toFolderId ? state.folders.find(f => f && f.id === opts.toFolderId) : null);
    const actor = (opts.actor !== undefined) ? opts.actor : (getCurrentUserIdentity(folder || toFolder || fromFolder || null) || null);

    let primaryTitle = opts.title || '';
    if (!primaryTitle) {
      if (action.startsWith('category_')) {
        primaryTitle = (cat && cat.name) || opts.categoryName || 'Untitled Category';
      } else if (action.startsWith('folder_')) {
        primaryTitle = (folder && folder.name) || opts.folderName || 'Untitled Folder';
      } else if (action.startsWith('collaborator_')) {
        primaryTitle = opts.memberName || opts.memberEmail || 'Collaborator';
      }
    }

    const resolveFolderColor = (f, fallback) => {
      if (!f) return fallback || null;
      return isFolderCollaborative(f) ? COLLAB_PROJECT_COLOR : (f.color || '#6366f1');
    };

    const entry = {
      id: 'hist-' + ts + '-' + Math.random().toString(36).substr(2, 5),
      action,
      dedupeKey: opts.dedupeKey || null,
      taskId: null,
      taskTitle: primaryTitle,
      folderId: (folder ? folder.id : opts.folderId) || null,
      folderName: (folder ? folder.name : opts.folderName) || null,
      folderIcon: (folder ? (folder.icon || '📁') : opts.folderIcon) || null,
      folderColor: resolveFolderColor(folder, opts.folderColor),
      categoryId: (cat ? cat.id : opts.categoryId) || null,
      categoryName: (cat ? cat.name : opts.categoryName) || null,
      categoryIcon: (cat ? (cat.icon || '🏷️') : opts.categoryIcon) || null,
      categoryColor: (cat ? (cat.color || '#6366f1') : opts.categoryColor) || null,
      fromFolderId: (fromFolder ? fromFolder.id : opts.fromFolderId) || null,
      fromFolderName: (fromFolder ? fromFolder.name : opts.fromFolderName) || null,
      fromFolderIcon: (fromFolder ? (fromFolder.icon || '📁') : opts.fromFolderIcon) || null,
      fromFolderColor: resolveFolderColor(fromFolder, opts.fromFolderColor),
      toFolderId: (toFolder ? toFolder.id : opts.toFolderId) || null,
      toFolderName: (toFolder ? toFolder.name : opts.toFolderName) || null,
      toFolderIcon: (toFolder ? (toFolder.icon || '📁') : opts.toFolderIcon) || null,
      toFolderColor: resolveFolderColor(toFolder, opts.toFolderColor),
      memberName: opts.memberName || null,
      memberEmail: opts.memberEmail || null,
      memberRole: opts.memberRole || null,
      leaveReason: opts.leaveReason || null,
      actorName: actor ? (actor.name || null) : null,
      actorEmail: actor ? (actor.email || null) : null,
      actorRole: actor ? (actor.role || null) : null,
      timestamp: ts,
      recordedAt: Date.now()
    };

    state.history.unshift(entry);
  }

  function mergeHistoryEntries(incomingHistory) {
    if (!Array.isArray(incomingHistory)) return;
    if (!Array.isArray(state.history)) state.history = [];
    const clearedAt = state.historyClearedAt || 0;

    const map = new Map();
    state.history.forEach(h => {
      const key = getHistoryEntryKey(h);
      if (!key) return;
      const effTime = Math.max(toEpochMs(h.timestamp), toEpochMs(h.recordedAt));
      if (clearedAt && effTime <= clearedAt) return;
      map.set(key, h);
    });

    incomingHistory.forEach(h => {
      const key = getHistoryEntryKey(h);
      if (!key) return;
      const effTime = Math.max(toEpochMs(h.timestamp), toEpochMs(h.recordedAt));
      if (clearedAt && effTime <= clearedAt) return;
      if (!map.has(key)) {
        map.set(key, h);
      } else {
        const cur = map.get(key);
        if (toEpochMs(h.timestamp) > toEpochMs(cur.timestamp)) {
          map.set(key, h);
        }
      }
    });

    state.history = Array.from(map.values()).sort((a, b) => toEpochMs(b.timestamp) - toEpochMs(a.timestamp));
  }

  function syncHistoryFromTasks() {
    if (!Array.isArray(state.history)) state.history = [];
    if (!Array.isArray(state.tasks)) return;

    const clearedAt = state.historyClearedAt || 0;

    // Deduplicate existing history entries while preserving non-task workspace & collaborator events
    const seen = new Set();
    state.history = state.history.filter(h => {
      const key = getHistoryEntryKey(h);
      if (!key) return false;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    state.tasks.forEach(task => {
      if (!task || !task.id) return;
      const createdTs = toEpochMs(task.createdAt) || Date.now();
      if (createdTs > clearedAt && !seen.has(task.id + ':added')) {
        recordHistoryEvent('added', task, task.createdBy || null, createdTs);
        seen.add(task.id + ':added');
      }

      if (task.completed) {
        const completedTs = toEpochMs(task.completedAt) || createdTs || Date.now();
        if (completedTs > clearedAt && !seen.has(task.id + ':completed')) {
          recordHistoryEvent('completed', task, task.completedBy || null, completedTs);
          seen.add(task.id + ':completed');
        }
      }
    });
  }

  function updateSettingsHistoryStatus() {
    const count = Array.isArray(state.history) ? state.history.length : 0;
    if (dom.settingsHistoryCountLabel) {
      dom.settingsHistoryCountLabel.textContent = `${count} ${t('history_events_recorded')}`;
    }
    if (dom.settingsClearHistoryBtn) {
      dom.settingsClearHistoryBtn.disabled = count === 0;
    }
  }

  function clearHistory() {
    if (!Array.isArray(state.history) || state.history.length === 0) {
      updateSettingsHistoryStatus();
      showToast(t('toast_history_cleared'), 'info');
      return;
    }
    state.history = [];
    state.historyClearedAt = Date.now();
    saveState();
    SoundFX.delete();
    updateSettingsHistoryStatus();
    showToast(t('toast_history_cleared'), 'info');
    renderAll();
  }

  function formatHistoryDateHeader(dateKey) {
    if (!dateKey) return '';
    const todayStr = getLocalDateString();
    if (dateKey === todayStr) return t('date_today');
    const yestStr = getOffsetDateString(-1);
    if (dateKey === yestStr) return t('date_yesterday');

    const parts = dateKey.split('-');
    if (parts.length !== 3) return dateKey;
    const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    const locale = state.language || 'en';
    try {
      return d.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    } catch (e) {
      return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    }
  }

  function formatHistoryTime(timestamp) {
    if (!timestamp) return '';
    const d = new Date(toEpochMs(timestamp));
    const locale = state.language || 'en';
    try {
      return d.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
    } catch (e) {
      return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
  }

  function renderHistoryView() {
    if (!dom.historySection) return;
    if (!Array.isArray(state.history)) state.history = [];

    // 1. Update summary stats (reflecting overall history)
    const totalEvents = state.history.length;
    const addedEvents = state.history.filter(h => h && h.action === 'added').length;
    const completedEvents = state.history.filter(h => h && h.action === 'completed').length;
    const changesEvents = state.history.filter(h => h && h.action !== 'added' && h.action !== 'completed').length;

    if (dom.historyStatTotal) dom.historyStatTotal.textContent = totalEvents;
    if (dom.historyStatAdded) dom.historyStatAdded.textContent = addedEvents;
    if (dom.historyStatCompleted) dom.historyStatCompleted.textContent = completedEvents;
    if (dom.historyStatChanges) dom.historyStatChanges.textContent = changesEvents;

    // 2. Sync filter tab active state
    if (dom.historyFilterTabs) {
      dom.historyFilterTabs.querySelectorAll('.view-btn').forEach(btn => {
        if (btn.dataset.historyFilter === state.historyFilter) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }

    // 3. Populate folder filter select while preserving current selection
    if (dom.historyFolderFilter) {
      const currentVal = state.historyFolderId || '';
      const folderMap = new Map();
      state.folders.forEach(f => {
        if (f && f.id) {
          folderMap.set(f.id, (f.icon || '📁') + ' ' + f.name);
        }
      });
      state.history.forEach(h => {
        if (!h) return;
        if (h.folderId && !folderMap.has(h.folderId) && h.folderName) {
          folderMap.set(h.folderId, (h.folderIcon || '📁') + ' ' + h.folderName);
        }
        if (h.fromFolderId && !folderMap.has(h.fromFolderId) && h.fromFolderName) {
          folderMap.set(h.fromFolderId, (h.fromFolderIcon || '📁') + ' ' + h.fromFolderName);
        }
        if (h.toFolderId && !folderMap.has(h.toFolderId) && h.toFolderName) {
          folderMap.set(h.toFolderId, (h.toFolderIcon || '📁') + ' ' + h.toFolderName);
        }
      });

      dom.historyFolderFilter.innerHTML = '';
      const allOpt = document.createElement('option');
      allOpt.value = '';
      allOpt.textContent = t('history_all_folders');
      dom.historyFolderFilter.appendChild(allOpt);

      const noFolderOpt = document.createElement('option');
      noFolderOpt.value = '__unassigned__';
      noFolderOpt.textContent = '📂 ' + t('no_folder');
      dom.historyFolderFilter.appendChild(noFolderOpt);

      folderMap.forEach((label, id) => {
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = label;
        dom.historyFolderFilter.appendChild(opt);
      });

      if (currentVal && (currentVal === '__unassigned__' || folderMap.has(currentVal))) {
        dom.historyFolderFilter.value = currentVal;
      } else {
        state.historyFolderId = '';
        dom.historyFolderFilter.value = '';
      }
    }

    if (dom.clearHistoryBtn) {
      dom.clearHistoryBtn.style.display = totalEvents > 0 ? 'inline-flex' : 'none';
    }

    // 4. Filter entries
    let items = state.history.slice();

    if (state.historyFilter === 'added') {
      items = items.filter(h => h && h.action === 'added');
    } else if (state.historyFilter === 'completed') {
      items = items.filter(h => h && h.action === 'completed');
    } else if (state.historyFilter === 'organization') {
      items = items.filter(h => h && ['category_created', 'category_moved', 'category_removed', 'folder_created', 'folder_removed'].includes(h.action));
    } else if (state.historyFilter === 'collaborators') {
      items = items.filter(h => h && ['collaborator_joined', 'collaborator_left'].includes(h.action));
    }

    if (state.historyFolderId === '__unassigned__') {
      items = items.filter(h => {
        if (!h) return false;
        if (h.action === 'category_moved') return !h.fromFolderId || !h.toFolderId;
        return !h.folderId;
      });
    } else if (state.historyFolderId) {
      const fid = state.historyFolderId;
      items = items.filter(h => h && (h.folderId === fid || h.fromFolderId === fid || h.toFolderId === fid));
    }

    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      items = items.filter(h => {
        if (!h) return false;
        const liveFolder = h.folderId ? state.folders.find(f => f.id === h.folderId) : null;
        const liveCat = h.categoryId ? state.categories.find(c => c.id === h.categoryId) : null;
        const fName = (liveFolder ? liveFolder.name : h.folderName) || '';
        const fromF = h.fromFolderName || '';
        const toF = h.toFolderName || '';
        const cName = (liveCat ? liveCat.name : h.categoryName) || '';
        const mName = h.memberName || '';
        const mEmail = h.memberEmail || '';
        const aName = h.actorName || '';
        return (
          (h.taskTitle && h.taskTitle.toLowerCase().includes(q)) ||
          fName.toLowerCase().includes(q) ||
          fromF.toLowerCase().includes(q) ||
          toF.toLowerCase().includes(q) ||
          cName.toLowerCase().includes(q) ||
          mName.toLowerCase().includes(q) ||
          mEmail.toLowerCase().includes(q) ||
          aName.toLowerCase().includes(q)
        );
      });
    }

    // 5. Sort newest first (if exact same millisecond, place 'completed' above 'added', and task events above auto-created folder/cat)
    items.sort((a, b) => {
      const diff = toEpochMs(b.timestamp) - toEpochMs(a.timestamp);
      if (diff !== 0) return diff;
      if (a.action !== b.action) {
        if (a.action === 'completed') return -1;
        if (b.action === 'completed') return 1;
      }
      return 0;
    });

    if (!dom.historyTimelineContainer) return;
    dom.historyTimelineContainer.innerHTML = '';

    if (items.length === 0) {
      if (dom.historyEmptyState) dom.historyEmptyState.style.display = 'block';
      return;
    }
    if (dom.historyEmptyState) dom.historyEmptyState.style.display = 'none';

    // 6. Group chronologically by local calendar date
    const groups = [];
    const groupMap = new Map();
    items.forEach(item => {
      const dateObj = new Date(toEpochMs(item.timestamp) || Date.now());
      const dateKey = getLocalDateString(dateObj);
      if (!groupMap.has(dateKey)) {
        const g = { dateKey, entries: [] };
        groupMap.set(dateKey, g);
        groups.push(g);
      }
      groupMap.get(dateKey).entries.push(item);
    });

    const folderVecSvg = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>';
    const miniPlusSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
    const miniCheckSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    const miniXSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
    const miniMoveArrowSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
    const miniExitSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>';

    groups.forEach(group => {
      const groupEl = document.createElement('div');
      groupEl.className = 'history-date-group';

      const headerEl = document.createElement('div');
      headerEl.className = 'history-date-header';
      headerEl.innerHTML = `
        <span class="history-date-pill">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          <span>${escapeHtml(formatHistoryDateHeader(group.dateKey))}</span>
        </span>
        <span class="history-date-line"></span>
        <span class="history-date-count">${group.entries.length} ${group.entries.length === 1 ? 'event' : 'events'}</span>
      `;
      groupEl.appendChild(headerEl);

      const listEl = document.createElement('div');
      listEl.className = 'history-group-list';

      group.entries.forEach(entry => {
        const action = entry.action || 'added';
        const isTaskEvent = (action === 'added' || action === 'completed');
        const liveTask = (isTaskEvent && entry.taskId) ? state.tasks.find(t => t && t.id === entry.taskId) : null;
        const liveFolder = entry.folderId ? state.folders.find(f => f && f.id === entry.folderId) : null;
        const liveCat = entry.categoryId ? state.categories.find(c => c && c.id === entry.categoryId) : null;

        const folderName = liveFolder ? liveFolder.name : entry.folderName;
        const folderIcon = liveFolder ? (liveFolder.icon || '📁') : (entry.folderIcon || '📁');
        const folderColor = liveFolder
          ? (isFolderCollaborative(liveFolder) ? COLLAB_PROJECT_COLOR : (liveFolder.color || '#6366f1'))
          : (entry.folderColor || '#6366f1');

        const catName = liveCat ? liveCat.name : entry.categoryName;
        const catIcon = liveCat ? (liveCat.icon || '🏷️') : (entry.categoryIcon || '🏷️');
        const catColor = liveCat ? (liveCat.color || '#6366f1') : (entry.categoryColor || '#6366f1');

        let displayTitle = entry.taskTitle || 'Untitled';
        if (isTaskEvent) {
          displayTitle = liveTask ? liveTask.title : (entry.taskTitle || 'Untitled Task');
        } else if (action.startsWith('category_')) {
          displayTitle = catName || entry.taskTitle || 'Untitled Category';
        } else if (action.startsWith('folder_')) {
          displayTitle = folderName || entry.taskTitle || 'Untitled Folder';
        } else if (action.startsWith('collaborator_')) {
          displayTitle = entry.memberName || entry.memberEmail || entry.taskTitle || 'Collaborator';
        }

        // Resolve visual variant, SVG icon, and translated action label
        let variant = 'added';
        let iconSvg = '';
        let actionMiniSvg = miniPlusSvg;
        let actionLabel = t('history_action_added');

        if (action === 'completed') {
          variant = 'completed';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
          actionMiniSvg = miniCheckSvg;
          actionLabel = t('history_action_completed');
        } else if (action === 'added') {
          variant = 'added';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>';
          actionMiniSvg = miniPlusSvg;
          actionLabel = t('history_action_added');
        } else if (action === 'category_created') {
          variant = 'cat-created';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>';
          actionMiniSvg = miniPlusSvg;
          actionLabel = t('history_action_cat_created');
        } else if (action === 'category_moved') {
          variant = 'cat-moved';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>';
          actionMiniSvg = miniMoveArrowSvg;
          actionLabel = t('history_action_cat_moved');
        } else if (action === 'category_removed') {
          variant = 'cat-removed';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="10" y1="10" x2="14" y2="14"></line><line x1="14" y1="10" x2="10" y2="14"></line></svg>';
          actionMiniSvg = miniXSvg;
          actionLabel = t('history_action_cat_removed');
        } else if (action === 'folder_created') {
          variant = 'folder-created';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><line x1="12" y1="11" x2="12" y2="17"></line><line x1="9" y1="14" x2="15" y2="14"></line></svg>';
          actionMiniSvg = miniPlusSvg;
          actionLabel = t('history_action_folder_created');
        } else if (action === 'folder_removed') {
          variant = 'folder-removed';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><line x1="9" y1="14" x2="15" y2="14"></line></svg>';
          actionMiniSvg = miniXSvg;
          actionLabel = t('history_action_folder_removed');
        } else if (action === 'collaborator_joined') {
          variant = 'collab-joined';
          iconSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>';
          actionMiniSvg = miniPlusSvg;
          actionLabel = t('history_action_collab_joined');
        } else if (action === 'collaborator_left') {
          const isKicked = entry.leaveReason === 'kicked';
          variant = isKicked ? 'collab-kicked' : 'collab-left';
          iconSvg = isKicked
            ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="18" y1="8" x2="23" y2="13"></line><line x1="23" y1="8" x2="18" y2="13"></line></svg>'
            : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="23" y1="11" x2="17" y2="11"></line></svg>';
          actionMiniSvg = isKicked ? miniXSvg : miniExitSvg;
          actionLabel = isKicked ? t('history_action_collab_kicked') : t('history_action_collab_left');
        }

        // Determine click navigation target
        let clickTargetFn = null;
        let clickHint = '';
        if (isTaskEvent && liveTask) {
          clickTargetFn = () => openTaskEditModal(liveTask);
          clickHint = 'Click to view or edit task details';
        } else if ((action === 'category_created' || action === 'category_moved') && liveCat) {
          clickTargetFn = () => {
            state.activeView = { type: 'category', id: liveCat.id };
            state.entry.categoryId = liveCat.id;
            if (liveCat.folderId) state.entry.folderId = liveCat.folderId;
            renderAll();
            SoundFX.click();
          };
          clickHint = 'Click to open category';
        } else if ((action === 'folder_created' || action === 'collaborator_joined' || action === 'collaborator_left') && liveFolder) {
          clickTargetFn = () => {
            state.activeView = { type: 'folder', id: liveFolder.id };
            state.entry.folderId = liveFolder.id;
            renderAll();
            SoundFX.folderSwitch();
          };
          clickHint = 'Click to open project folder';
        }

        const card = document.createElement('div');
        const removedTaskClass = (isTaskEvent && !liveTask) ? 'is-removed' : '';
        card.className = `history-item is-${variant} ${clickTargetFn ? 'is-clickable' : ''} ${removedTaskClass}`.trim();
        if (clickTargetFn) {
          card.title = clickHint;
          card.addEventListener('click', clickTargetFn);
        }

        // Build contextual metadata chips
        let metaChipsHtml = '';

        const renderFolderChip = (fName, fIcon, fColor) => {
          const vis = (!fIcon || fIcon === '📁') ? folderVecSvg : `<span>${escapeHtml(fIcon)}</span>`;
          const col = fColor || '#6366f1';
          return `<span class="history-meta-chip" style="border-color: ${col}44; color: ${col};">${vis} <span>${escapeHtml(fName)}</span></span>`;
        };

        const renderCatChip = (cName, cIcon, cColor) => {
          const col = cColor || '#6366f1';
          const vis = (!cIcon || cIcon === '🏷️')
            ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`
            : `<span style="width:7px;height:7px;border-radius:50%;background:${col};display:inline-block;"></span> <span>${escapeHtml(cIcon)}</span>`;
          return `<span class="history-meta-chip" style="border-color: ${col}44;">${vis} <span>${escapeHtml(cName)}</span></span>`;
        };

        if (action === 'category_moved') {
          if (catName) metaChipsHtml += renderCatChip(catName, catIcon, catColor);
          const liveFrom = entry.fromFolderId ? state.folders.find(f => f && f.id === entry.fromFolderId) : null;
          const liveTo = entry.toFolderId ? state.folders.find(f => f && f.id === entry.toFolderId) : null;
          const fromLabel = liveFrom ? liveFrom.name : (entry.fromFolderName || t('no_folder'));
          const toLabel = liveTo ? liveTo.name : (entry.toFolderName || t('no_folder'));
          const routeArrow = '<svg class="route-arrow-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="13 6 19 12 13 18"></polyline></svg>';
          metaChipsHtml += `<span class="history-meta-chip move-route-chip">${folderVecSvg} <span>${escapeHtml(fromLabel)}</span> ${routeArrow} <span>${escapeHtml(toLabel)}</span></span>`;
        } else if (action.startsWith('collaborator_')) {
          if (folderName) metaChipsHtml += renderFolderChip(folderName, folderIcon, folderColor);
          if (entry.memberEmail && entry.memberName && entry.memberEmail.toLowerCase() !== entry.memberName.toLowerCase()) {
            const mailSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>';
            metaChipsHtml += `<span class="history-meta-chip">${mailSvg} <span>${escapeHtml(entry.memberEmail)}</span></span>`;
          }
          if (entry.memberRole) {
            const shieldSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>';
            metaChipsHtml += `<span class="history-meta-chip collab-role-chip">${shieldSvg} <span>${escapeHtml(entry.memberRole)}</span></span>`;
          }
        } else {
          if (folderName) metaChipsHtml += renderFolderChip(folderName, folderIcon, folderColor);
          else if (action === 'category_created' && !entry.folderId) {
            metaChipsHtml += `<span class="history-meta-chip">${folderVecSvg} <span>${escapeHtml(t('no_folder'))}</span></span>`;
          }
          if (catName) metaChipsHtml += renderCatChip(catName, catIcon, catColor);
          if (isTaskEvent) {
            const priority = liveTask ? liveTask.priority : (entry.priority || 'medium');
            if (priority === 'high') {
              metaChipsHtml += `<span class="history-meta-chip prio-high"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> <span>${escapeHtml(t('prio_urgent'))}</span></span>`;
            }
          }
        }

        // Actor attribution badge (crisp vector user SVG)
        const rawActor = entry.actorName || '';
        const isDefaultPlaceholder = ['host', 'user', 'Host (You)'].includes(rawActor) &&
          (!entry.actorEmail || entry.actorEmail === 'host@taskerup.io' || entry.actorEmail === 'user@taskerup.io');
        const isRedundantSelfJoin = (action === 'collaborator_joined' || (action === 'collaborator_left' && entry.leaveReason === 'left')) &&
          rawActor && entry.memberName && rawActor.toLowerCase() === entry.memberName.toLowerCase();
        if (rawActor && !isRedundantSelfJoin && (!isDefaultPlaceholder || entry.actorRole === 'member')) {
          const isMemberRole = entry.actorRole === 'member';
          const userSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
          metaChipsHtml += `<span class="history-meta-chip actor-chip ${isMemberRole ? 'is-member' : ''}">${userSvg} <span>${escapeHtml(rawActor)}</span></span>`;
        }

        const removedSvg = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg>';
        const clockSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>';

        card.innerHTML = `
          <div class="history-icon-badge ${variant}">
            ${iconSvg}
          </div>
          <div class="history-item-body">
            <div class="history-item-top">
              <div class="history-title-row">
                <span class="history-action-pill ${variant}">${actionMiniSvg}<span>${escapeHtml(actionLabel)}</span></span>
                <span class="history-task-title">${escapeHtml(displayTitle)}</span>
                ${(isTaskEvent && !liveTask) ? `<span class="history-removed-tag">${removedSvg}<span>${escapeHtml(t('history_removed_badge'))}</span></span>` : ''}
              </div>
              <span class="history-time-stamp" title="${escapeHtml(formatFullDateTime(entry.timestamp))}">${clockSvg}<span>${escapeHtml(formatHistoryTime(entry.timestamp))}</span></span>
            </div>
            ${metaChipsHtml ? `<div class="history-meta-row">${metaChipsHtml}</div>` : ''}
          </div>
        `;

        listEl.appendChild(card);
      });

      groupEl.appendChild(listEl);
      dom.historyTimelineContainer.appendChild(groupEl);
    });
  }

  // ==========================================
  // 7C. COLLAB LISTENERS, ROLES, ATTACHMENTS & AI HELPERS
  // ==========================================
  function stripStaleAiHintMessages(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(m => {
      if (!m || !m.isSystem) return true;
      if (typeof m.id === 'string' && m.id.startsWith('msg-ai-hint-')) return false;
      if (typeof m.text === 'string' && m.text.includes('Could not reach Antigravity Bridge')) return false;
      return true;
    });
  }

  function syncNowToMcp() {
    if (window.TaskerAI && typeof window.TaskerAI.isMcpBridgeActive === 'function' && window.TaskerAI.isMcpBridgeActive() && window.CloudSync && typeof window.CloudSync.syncMcpWorkspace === 'function') {
      const hash = window.TaskerAI.getConfig().mcpKeyHash;
      if (!hash) return;
      window.CloudSync.syncMcpWorkspace(hash, {
        tasks: state.tasks || [],
        folders: state.folders || [],
        categories: state.categories || [],
        history: state.history || [],
        historyClearedAt: state.historyClearedAt || 0,
        personalAiChat: state.personalAiChat || [],
        personalAiChatResetAt: state.personalAiChatResetAt || 0
      });
    }
  }

  function savePersonalAiChat(skipMcp = false) {
    try {
      localStorage.setItem(PERSONAL_AI_CHAT_KEY, JSON.stringify((state.personalAiChat || []).slice(-100)));
      localStorage.setItem(PERSONAL_AI_RESET_KEY, String(state.personalAiChatResetAt || 0));
    } catch (e) {}
    if (!skipMcp) {
      syncNowToMcp();
    }
  }

  function saveChatReadMap() {
    try {
      localStorage.setItem(CHAT_READ_KEY, JSON.stringify(state.chatLastReadAt || {}));
    } catch (e) {}
  }

  function ensureCollabListeners() {
    if (!window.CloudSync || typeof window.CloudSync.listenToCollaborativeProject !== 'function') return;
    (state.folders || []).forEach(f => {
      if (f && isFolderCollaborative(f)) {
        window.CloudSync.listenToCollaborativeProject(f.id, (cloudData) => {
          handleSharedProjectIncomingSync(f.id, cloudData);
        });
      }
    });
  }

  function getCurrentViewCollabFolder() {
    if (!state.activeView) return null;
    if (state.activeView.type === 'folder' && state.activeView.id) {
      const f = state.folders.find(x => x && x.id === state.activeView.id);
      return (f && isFolderCollaborative(f)) ? f : null;
    }
    if (state.activeView.type === 'category' && state.activeView.id) {
      const cat = state.categories.find(c => c && c.id === state.activeView.id);
      if (cat && cat.folderId) {
        const f = state.folders.find(x => x && x.id === cat.folderId);
        return (f && isFolderCollaborative(f)) ? f : null;
      }
    }
    return null;
  }

  function isUserVisitorForFolder(folder) {
    if (!folder || !isFolderCollaborative(folder)) return false;
    const u = getCurrentUserIdentity(folder);
    return !!(u && (u.role === 'visitor' || u.role === 'viewer'));
  }

  function mergeChatMessages(localChat, remoteChat, resetAt = 0) {
    const localArr = Array.isArray(localChat) ? localChat : [];
    const remoteArr = Array.isArray(remoteChat) ? remoteChat : [];
    let effectiveResetAt = Number(resetAt) || 0;
    [...localArr, ...remoteArr].forEach(m => {
      if (m && m.isChatReset && (m.createdAt || 0) > effectiveResetAt) {
        effectiveResetAt = m.createdAt || 0;
      }
    });

    const map = new Map();
    const addMsg = (m) => {
      if (!m || (!m.id && !m.text)) return;
      if (effectiveResetAt && (m.createdAt || 0) < effectiveResetAt) return;
      const key = m.id || (`${m.senderEmail || 'u'}-${m.createdAt || 0}`);
      map.set(key, m);
    };
    localArr.forEach(addMsg);
    remoteArr.forEach(addMsg);
    return Array.from(map.values()).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  }

  function getUnreadChatCount(folder) {
    if (!folder || !Array.isArray(folder.chat)) return 0;
    const lastRead = (state.chatLastReadAt && state.chatLastReadAt[folder.id]) || 0;
    const user = getCurrentUserIdentity(folder);
    const myEmail = (user && user.email ? user.email : '').toLowerCase();
    return folder.chat.filter(m =>
      m && !m.isSystem &&
      (m.createdAt || 0) > lastRead &&
      (m.senderEmail || '').toLowerCase() !== myEmail
    ).length;
  }

  function markChatRead(folderId) {
    if (!folderId) return;
    if (!state.chatLastReadAt || typeof state.chatLastReadAt !== 'object') state.chatLastReadAt = {};
    state.chatLastReadAt[folderId] = Date.now();
    saveChatReadMap();
  }

  function buildWorkspaceContext(folder = null) {
    const scopeTasks = folder
      ? state.tasks.filter(t => t && t.folderId === folder.id)
      : state.tasks.slice(0, 30);
    const taskLines = scopeTasks.slice(0, 25).map(t =>
      `- [${t.completed ? 'DONE' : 'OPEN'}] (${t.id}) "${t.title}" [prio:${t.priority || 'medium'}${t.dueDate ? ', due:' + t.dueDate : ''}]`
    );
    const folderNames = state.folders.map(f => f.name).join(', ');
    const catNames = (folder
      ? state.categories.filter(c => c.folderId === folder.id)
      : state.categories
    ).map(c => c.name).join(', ');
    return [
      folder ? `Project: ${folder.name}` : `Projects: ${folderNames || 'None'}`,
      catNames ? `Categories: ${catNames}` : '',
      `Tasks (${scopeTasks.length}):\n${taskLines.join('\n') || '(none)'}`
    ].filter(Boolean).join('\n');
  }

  function isAiInteractiveEnabled() {
    return !!(window.TaskerAI && window.TaskerAI.getConfig().interactiveEnabled);
  }

  function getActiveAiLabel(folder = null) {
    if (window.TaskerAI) {
      const p = (folder && folder.aiProvider) || window.TaskerAI.getConfig().provider || 'gemini';
      return (folder && folder.aiName) || window.TaskerAI.getProviderDisplayName(p);
    }
    return (folder && folder.aiName) || 'AI Assistant';
  }

  function toggleFolderAI(folder, providerOverride = null) {
    if (!folder) return;
    if (!isFolderCollaborative(folder)) {
      folder.isCollaborative = true;
      folder.color = COLLAB_PROJECT_COLOR;
    }
    ensureFolderCollaboration(folder);
    const nextEnabled = !folder.aiEnabled;
    const provider = providerOverride || folder.aiProvider || (window.TaskerAI ? window.TaskerAI.getConfig().provider : 'gemini');
    const aiName = window.TaskerAI ? window.TaskerAI.getProviderDisplayName(provider) : 'AI Assistant';

    folder.aiEnabled = nextEnabled;
    folder.aiProvider = provider;
    folder.aiName = aiName;
    if (!folder.aiChatMode) folder.aiChatMode = 'all';

    if (nextEnabled) {
      const joinMsg = {
        id: 'msg-ai-join-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        isSystem: true,
        text: `🤖 ${aiName} joined "${folder.name}" to help do tasks and chat!`,
        createdAt: Date.now()
      };
      if (!Array.isArray(folder.chat)) folder.chat = [];
      folder.chat.push(joinMsg);
      recordSystemHistoryEvent('collaborator_joined', {
        folder,
        memberName: aiName,
        memberEmail: 'ai@taskerup.io',
        memberRole: 'ai',
        actor: getCurrentUserIdentity(folder)
      });
      if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
        window.CloudSync.sendProjectChatMessage(folder.id, joinMsg, () => {
          const fTasks = state.tasks.filter(t => t && t.folderId === folder.id);
          const fCats = state.categories.filter(c => c && c.folderId === folder.id);
          return window.CloudSync.syncCollaborativeProject(folder, fTasks, fCats);
        });
      }
      SoundFX.collabOn();
      showToast(`🤖 ${aiName} added to "${folder.name}"!`, 'success');
      if (!isAiInteractiveEnabled() || (window.TaskerAI && !window.TaskerAI.isProviderReady(provider))) {
        showToast('Tip: Enable AI Interaction and add your API key in Settings → AI Assistant.', 'info');
      }
    } else {
      const leaveMsg = {
        id: 'msg-ai-leave-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        isSystem: true,
        text: `🤖 ${aiName} was removed from "${folder.name}"`,
        createdAt: Date.now()
      };
      if (!Array.isArray(folder.chat)) folder.chat = [];
      folder.chat.push(leaveMsg);
      recordSystemHistoryEvent('collaborator_left', {
        folder,
        memberName: aiName,
        memberEmail: 'ai@taskerup.io',
        memberRole: 'ai',
        leaveReason: 'kicked',
        actor: getCurrentUserIdentity(folder)
      });
      if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
        window.CloudSync.sendProjectChatMessage(folder.id, leaveMsg);
      }
      SoundFX.collabOff();
      showToast(`Removed ${aiName} from "${folder.name}".`, 'info');
    }

    saveState(false, true);
    if (dom.inviteMemberModal && dom.inviteMemberModal.classList.contains('open')) {
      renderInviteModalContent(folder);
    }
    renderAll();
  }

  async function runAiOnTask(task, forceRun = false) {
    if (!task || !window.TaskerAI) return;
    const folder = task.folderId ? state.folders.find(f => f && f.id === task.folderId) : null;
    const cfg = window.TaskerAI.getConfig();
    const provider = (folder && folder.aiEnabled && folder.aiProvider) ? folder.aiProvider : cfg.provider;
    const aiName = window.TaskerAI.getProviderDisplayName(provider);

    const hasDirect = typeof window.TaskerAI.hasDirectBrowserTransport === 'function'
      ? window.TaskerAI.hasDirectBrowserTransport(provider)
      : window.TaskerAI.isProviderReady(provider);
    const hasMcp = typeof window.TaskerAI.isMcpBridgeActive === 'function' && window.TaskerAI.isMcpBridgeActive();

    if (!hasDirect && hasMcp && (forceRun || (cfg.interactiveEnabled && provider === 'antigravity'))) {
      task.aiStatus = 'working';
      task.aiProvider = 'antigravity';
      task.awaitingMcpExecution = true;
      saveState(false, true);
      showToast('📤 Sent task to Antigravity via MCP!', 'info');
      renderAll();
      return;
    }

    if (!forceRun && !cfg.interactiveEnabled) return;
    if (!window.TaskerAI.isProviderReady(provider)) {
      if (forceRun) {
        showToast(`Paste your ${aiName} API key to get started!`, 'warning');
        openAiSettingsPrompt(provider);
      } else if (folder && folder.aiEnabled) {
        showToast(`Configure your ${aiName} API key in Settings → AI Assistant to run AI.`, 'warning');
      }
      return;
    }

    task.aiStatus = 'working';
    task.aiProvider = provider;
    saveState();
    renderAll();

    try {
      const extracted = (window.TaskerAttachments && Array.isArray(task.attachments) && task.attachments.length)
        ? await window.TaskerAttachments.extractAttachmentsForAI(task.attachments, task.folderId || null)
        : [];
      const res = await window.TaskerAI.executeTask(task, buildWorkspaceContext(folder), extracted, provider);

      const liveTask = state.tasks.find(t => t && t.id === task.id);
      if (!liveTask) return;

      liveTask.aiStatus = 'done';
      liveTask.aiProvider = res.provider || provider;
      liveTask.aiSummary = res.summary || 'AI Deliverable';
      liveTask.aiOutput = res.deliverable || '';
      liveTask.aiSteps = (res.steps || []).map(s => ({ text: String(s), done: false }));

      if (cfg.autoCompleteTasks && res.autoComplete && !liveTask.completed) {
        liveTask.completed = true;
        liveTask.completedAt = Date.now();
        liveTask.completedBy = {
          name: aiName,
          email: 'ai@taskerup.io',
          role: 'ai',
          at: liveTask.completedAt
        };
        liveTask.memberCompleted = false;
        recordHistoryEvent('completed', liveTask, liveTask.completedBy, liveTask.completedAt);
      }

      saveState(false, true);
      SoundFX.complete();
      showToast(`🤖 ${aiName} completed "${liveTask.title.slice(0, 28)}"!`, 'success');
      renderAll();
    } catch (err) {
      const errMsgText = String((err && err.message) || err || '');
      if (hasMcp && (provider === 'antigravity' || errMsgText.includes('Antigravity Bridge'))) {
        window.TaskerAI.saveConfig({ antigravityMode: 'browser' });
        const liveTask = state.tasks.find(t => t && t.id === task.id);
        if (liveTask) {
          liveTask.aiStatus = 'working';
          liveTask.aiProvider = 'antigravity';
          liveTask.awaitingMcpExecution = true;
        }
        saveState(false, true);
        showToast('📤 Routed task to Antigravity via MCP!', 'info');
        renderAll();
        return;
      }
      const liveTask = state.tasks.find(t => t && t.id === task.id);
      if (liveTask) {
        liveTask.aiStatus = 'error';
        liveTask.aiOutput = (err && err.message) ? err.message : 'AI execution failed.';
        liveTask.aiSummary = 'AI Error';
      }
      saveState();
      SoundFX.error();
      showToast(`AI Error: ${(err && err.message) || err}`, 'error');
      renderAll();
    }
  }

  function applyAiChatActions(actions, folder = null) {
    if (!Array.isArray(actions) || !actions.length) return;
    let changed = false;
    actions.forEach(act => {
      if (!act || !act.action) return;
      if (act.action === 'add_task' && act.title) {
        let catId = null;
        if (act.categoryName) {
          const matchCat = state.categories.find(c =>
            c && c.name && c.name.toLowerCase() === String(act.categoryName).toLowerCase() &&
            (folder ? c.folderId === folder.id : true)
          );
          if (matchCat) catId = matchCat.id;
        }
        const now = Date.now();
        const newTask = {
          id: 'task-' + now + '-' + Math.random().toString(36).slice(2, 6),
          title: String(act.title).trim(),
          notes: act.notes ? String(act.notes) : '',
          folderId: folder ? folder.id : null,
          categoryId: catId,
          priority: ['low', 'medium', 'high'].includes(act.priority) ? act.priority : 'medium',
          dueDate: act.dueDate || '',
          attachments: [],
          completed: false,
          completedAt: null,
          createdBy: { name: getActiveAiLabel(folder), email: 'ai@taskerup.io', role: 'ai' },
          starred: act.priority === 'high',
          createdAt: now
        };
        state.tasks.unshift(newTask);
        recordHistoryEvent('added', newTask, newTask.createdBy, now);
        changed = true;
      } else if (act.action === 'complete_task') {
        const target = act.taskId
          ? state.tasks.find(t => t && t.id === act.taskId)
          : state.tasks.find(t => t && act.titleMatch && t.title && t.title.toLowerCase().includes(String(act.titleMatch).toLowerCase()) && (!folder || t.folderId === folder.id));
        if (target && !target.completed) {
          target.completed = true;
          target.completedAt = Date.now();
          target.completedBy = { name: getActiveAiLabel(folder), email: 'ai@taskerup.io', role: 'ai', at: target.completedAt };
          recordHistoryEvent('completed', target, target.completedBy, target.completedAt);
          changed = true;
        }
      }
    });
    if (changed) {
      saveState(false, true);
      renderAll();
    }
  }

  async function handleAiChatInteraction(folderOrPersonal, userMsg) {
    if (!window.TaskerAI) return;
    const isPersonal = folderOrPersonal === '__personal_ai__';
    const folder = isPersonal ? null : folderOrPersonal;
    const cfg = window.TaskerAI.getConfig();
    const hasMcp = typeof window.TaskerAI.isMcpBridgeActive === 'function' && window.TaskerAI.isMcpBridgeActive();
    if (!cfg.interactiveEnabled && !hasMcp) return;

    if (!isPersonal) {
      if (!folder || !folder.aiEnabled) return;
      if (folder.aiChatMode === 'mention' && !/@(ai|gemini|claude|antigravity)\b/i.test(userMsg.text || '')) {
        return;
      }
    }

    if (hasMcp) {
      if (isPersonal) {
        state.personalAiChat = stripStaleAiHintMessages(state.personalAiChat);
      } else if (folder && Array.isArray(folder.chat)) {
        folder.chat = stripStaleAiHintMessages(folder.chat);
      }
    }

    const provider = (!isPersonal && folder && folder.aiProvider) ? folder.aiProvider : cfg.provider;
    const aiName = window.TaskerAI.getProviderDisplayName(provider);
    const hasDirect = typeof window.TaskerAI.hasDirectBrowserTransport === 'function'
      ? window.TaskerAI.hasDirectBrowserTransport(provider)
      : window.TaskerAI.isProviderReady(provider);

    if (!hasDirect && hasMcp) {
      if (userMsg) userMsg.awaitingMcpReply = true;
      const targetKey = isPersonal ? '__personal_ai__' : folder.id;
      state.typingMap = state.typingMap || {};
      state.typingMap[targetKey] = Object.assign({}, state.typingMap[targetKey] || {}, {
        __ai__: { name: '🤖 Antigravity AI', email: 'ai@taskerup.io', timestamp: Date.now() + 25000 }
      });
      renderTypingIndicator(targetKey);
      if (isPersonal) {
        savePersonalAiChat(false);
        renderProjectChat('__personal_ai__', true);
      } else {
        saveState(false, true);
        renderProjectChat(folder, true);
      }
      return;
    }

    if (!hasDirect) {
      const hintMsg = {
        id: 'msg-ai-hint-' + Date.now(),
        isSystem: true,
        text: `Configure your ${aiName} API key in Settings → AI Assistant to chat with ${aiName}.`,
        createdAt: Date.now()
      };
      if (isPersonal) {
        state.personalAiChat.push(hintMsg);
        savePersonalAiChat();
        renderProjectChat('__personal_ai__');
      } else {
        folder.chat.push(hintMsg);
        renderProjectChat(folder);
      }
      return;
    }

    // Show local typing indicator for AI
    const targetKey = isPersonal ? '__personal_ai__' : folder.id;
    state.typingMap = state.typingMap || {};
    state.typingMap[targetKey] = Object.assign({}, state.typingMap[targetKey] || {}, {
      __ai__: { name: `🤖 ${aiName}`, email: 'ai@taskerup.io', timestamp: Date.now() }
    });
    renderTypingIndicator(targetKey);

    try {
      const history = isPersonal ? state.personalAiChat : folder.chat;
      const res = await window.TaskerAI.chatReply(history, buildWorkspaceContext(folder), folder, provider);
      if (state.typingMap[targetKey]) delete state.typingMap[targetKey].__ai__;
      renderTypingIndicator(targetKey);

      const aiMsg = {
        id: 'msg-ai-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        replyToId: userMsg ? userMsg.id : null,
        senderName: aiName,
        senderEmail: 'ai@taskerup.io',
        role: 'ai',
        isAi: true,
        text: res.reply || 'Done!',
        createdAt: Date.now()
      };

      if (isPersonal) {
        state.personalAiChat.push(aiMsg);
        savePersonalAiChat();
        applyAiChatActions(res.actions, null);
        if (state.isChatOpen && state.activeCollabFolderId === '__personal_ai__') {
          renderProjectChat('__personal_ai__', true);
        }
        SoundFX.chatReceive();
      } else {
        if (!Array.isArray(folder.chat)) folder.chat = [];
        folder.chat.push(aiMsg);
        applyAiChatActions(res.actions, folder);
        saveState(false, true);
        if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
          window.CloudSync.sendProjectChatMessage(folder.id, aiMsg, () => {
            const fTasks = state.tasks.filter(t => t && t.folderId === folder.id);
            const fCats = state.categories.filter(c => c && c.folderId === folder.id);
            return window.CloudSync.syncCollaborativeProject(folder, fTasks, fCats);
          });
        }
        if (state.isChatOpen && state.activeCollabFolderId === folder.id) {
          markChatRead(folder.id);
          renderProjectChat(folder, true);
        }
        renderTopHeader();
        SoundFX.chatReceive();
      }
    } catch (err) {
      const errMsgText = String((err && err.message) || err || '');
      if (hasMcp && (provider === 'antigravity' || errMsgText.includes('Antigravity Bridge'))) {
        window.TaskerAI.saveConfig({ antigravityMode: 'browser' });
        if (userMsg) userMsg.awaitingMcpReply = true;
        state.typingMap = state.typingMap || {};
        state.typingMap[targetKey] = Object.assign({}, state.typingMap[targetKey] || {}, {
          __ai__: { name: '🤖 Antigravity AI', email: 'ai@taskerup.io', timestamp: Date.now() + 25000 }
        });
        renderTypingIndicator(targetKey);
        if (isPersonal) {
          savePersonalAiChat(false);
          renderProjectChat('__personal_ai__', true);
        } else {
          saveState(false, true);
          renderProjectChat(folder, true);
        }
        return;
      }
      if (state.typingMap[targetKey]) delete state.typingMap[targetKey].__ai__;
      renderTypingIndicator(targetKey);
      const errMsg = {
        id: 'msg-ai-err-' + Date.now(),
        isSystem: true,
        text: `AI error: ${(err && err.message) || err}`,
        createdAt: Date.now()
      };
      if (isPersonal) {
        state.personalAiChat.push(errMsg);
        savePersonalAiChat();
        renderProjectChat('__personal_ai__', true);
      } else {
        folder.chat.push(errMsg);
        renderProjectChat(folder, true);
      }
      SoundFX.error();
    }
  }

  async function handleIncomingFiles(fileList, target = 'entry') {
    if (!window.TaskerAttachments) return;
    const { attachments, errors } = await window.TaskerAttachments.processFiles(fileList);
    if (errors && errors.length) {
      errors.forEach(err => {
        if (err.error === 'too_large') {
          showToast(`${t('toast_file_too_large')} ${err.name}`, 'error');
        } else {
          showToast(`Could not attach ${err.name}`, 'error');
        }
      });
    }
    if (!attachments.length) return;

    if (target === 'edit') {
      editingTaskAttachments.push(...attachments);
      renderEditTaskAttachments();
    } else {
      if (!Array.isArray(state.entry.attachments)) state.entry.attachments = [];
      state.entry.attachments.push(...attachments);
      renderEntryAttachmentsPreview();
    }
    SoundFX.chipSelect();
  }

  function renderEntryAttachmentsPreview() {
    if (!dom.entryAttachmentsPreview || !window.TaskerAttachments) return;
    const list = Array.isArray(state.entry.attachments) ? state.entry.attachments : [];
    dom.entryAttachmentsPreview.innerHTML = '';
    if (!list.length) {
      dom.entryAttachmentsPreview.style.display = 'none';
      return;
    }
    dom.entryAttachmentsPreview.style.display = 'flex';
    list.forEach((att, idx) => {
      const chip = document.createElement('div');
      chip.className = 'attachment-chip';
      const thumbHtml = (att.isImage && att.thumbUrl)
        ? `<img class="attachment-chip-thumb" src="${att.thumbUrl}" alt="${escapeHtml(att.name)}">`
        : window.TaskerAttachments.getFileIconSvg(att, 15);
      chip.innerHTML = `
        ${thumbHtml}
        <span class="attachment-chip-name" title="${escapeHtml(att.name)}">${escapeHtml(att.name)}</span>
        <span class="attachment-chip-size">${window.TaskerAttachments.formatBytes(att.size)}</span>
        <button type="button" class="attachment-chip-remove" title="Remove attachment">×</button>
      `;
      chip.querySelector('.attachment-chip-remove').addEventListener('click', async () => {
        const [removed] = state.entry.attachments.splice(idx, 1);
        if (removed && removed.id) await window.TaskerAttachments.deleteBlob(removed.id);
        renderEntryAttachmentsPreview();
      });
      dom.entryAttachmentsPreview.appendChild(chip);
    });
  }

  function renderEditTaskAttachments() {
    if (!dom.editTaskAttachmentsList || !window.TaskerAttachments) return;
    dom.editTaskAttachmentsList.innerHTML = '';
    const taskId = dom.editTaskId ? dom.editTaskId.value : '';
    const task = taskId ? state.tasks.find(t => t && t.id === taskId) : null;
    const folderId = task ? task.folderId : null;
    const isVisitor = folderId ? isUserVisitorForFolder(state.folders.find(f => f && f.id === folderId)) : false;

    editingTaskAttachments.forEach((att, idx) => {
      const card = document.createElement('div');
      card.className = 'edit-att-card';
      const thumbContent = (att.isImage && (att.thumbUrl || att.inlineData))
        ? `<img src="${att.thumbUrl || att.inlineData}" alt="${escapeHtml(att.name)}">`
        : window.TaskerAttachments.getFileIconSvg(att, 28);
      card.innerHTML = `
        <div class="edit-att-thumb-wrap" title="Click to preview">${thumbContent}</div>
        <div class="edit-att-meta">
          <span class="edit-att-name" title="${escapeHtml(att.name)}">${escapeHtml(att.name)}</span>
          <span class="edit-att-size">${window.TaskerAttachments.formatBytes(att.size)}</span>
        </div>
        <div class="edit-att-actions">
          <button type="button" class="edit-att-mini-btn dl">Download</button>
          ${!isVisitor ? '<button type="button" class="edit-att-mini-btn remove">Remove</button>' : ''}
        </div>
      `;
      card.querySelector('.edit-att-thumb-wrap').addEventListener('click', () => {
        window.TaskerAttachments.openPreviewModal(editingTaskAttachments, idx, folderId);
      });
      card.querySelector('.dl').addEventListener('click', () => {
        window.TaskerAttachments.downloadAttachment(att, folderId);
      });
      const remBtn = card.querySelector('.remove');
      if (remBtn) {
        remBtn.addEventListener('click', () => {
          const [removed] = editingTaskAttachments.splice(idx, 1);
          if (removed && removed.id) removedEditAttachmentIds.push(removed.id);
          renderEditTaskAttachments();
        });
      }
      dom.editTaskAttachmentsList.appendChild(card);
    });
  }

  function renderGuideMcpPrompt(clientName = null) {
    if (!window.TaskerAI || !dom.guideMcpPromptPreview) return;
    if (clientName) activeGuideMcpClient = clientName;
    if (dom.guideMcpPromptTabs) {
      dom.guideMcpPromptTabs.querySelectorAll('[data-guide-mcp-client]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.guideMcpClient === activeGuideMcpClient);
      });
    }
    dom.guideMcpPromptPreview.textContent = typeof window.TaskerAI.getMcpSetupPrompt === 'function'
      ? window.TaskerAI.getMcpSetupPrompt(activeGuideMcpClient)
      : window.TaskerAI.getMcpConfigSnippet(activeGuideMcpClient);
  }

  function renderMcpSnippet(clientName = null) {
    if (!window.TaskerAI || !dom.mcpConfigPreview) return;
    if (clientName) activeMcpClient = clientName;
    if (dom.mcpClientTabs) {
      dom.mcpClientTabs.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mcpClient === activeMcpClient);
      });
    }
    dom.mcpConfigPreview.textContent = window.TaskerAI.getMcpConfigSnippet(activeMcpClient);
    if (dom.mcpPromptPreview && typeof window.TaskerAI.getMcpSetupPrompt === 'function') {
      dom.mcpPromptPreview.textContent = window.TaskerAI.getMcpSetupPrompt(activeMcpClient);
    }
    renderGuideMcpPrompt();
  }

  function switchAiGuideTab(tabName = 'quick') {
    const valid = ['quick', 'mcp', 'sdk'].includes(tabName) ? tabName : 'quick';
    if (dom.aiGuideTabs) {
      dom.aiGuideTabs.querySelectorAll('[data-guide-tab]').forEach(btn => {
        const isActive = btn.dataset.guideTab === valid;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }
    if (dom.aiGuidePanelQuick) dom.aiGuidePanelQuick.style.display = valid === 'quick' ? 'flex' : 'none';
    if (dom.aiGuidePanelMcp) dom.aiGuidePanelMcp.style.display = valid === 'mcp' ? 'flex' : 'none';
    if (dom.aiGuidePanelSdk) dom.aiGuidePanelSdk.style.display = valid === 'sdk' ? 'flex' : 'none';
  }

  function openAiGuideModal(initialTab = 'quick') {
    if (!dom.aiGuideModal) return;
    switchAiGuideTab(initialTab);
    renderGuideMcpPrompt(activeGuideMcpClient);
    dom.aiGuideModal.classList.add('open');
  }

  function closeAiGuideModal() {
    if (dom.aiGuideModal) dom.aiGuideModal.classList.remove('open');
  }

  function openAiSettingsPrompt(provider = null) {
    if (!dom.settingsModal) return;
    if (provider && window.TaskerAI) {
      window.TaskerAI.saveConfig({ provider });
    }
    syncAiSettingsUI();
    dom.settingsModal.classList.add('open');
    const secEl = document.getElementById('settingsAiSection');
    if (secEl) secEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      const activeP = provider || (window.TaskerAI ? window.TaskerAI.getConfig().provider : 'gemini');
      const targetInput = activeP === 'claude'
        ? dom.settingsClaudeKeyInput
        : activeP === 'antigravity'
          ? dom.settingsAntigravityKeyInput
          : dom.settingsGeminiKeyInput;
      if (targetInput) targetInput.focus();
    }, 120);
  }

  function syncAiSettingsUI() {
    if (!window.TaskerAI) return;
    const cfg = window.TaskerAI.getConfig();
    const sec = window.TaskerAI.getSecrets();
    const p = cfg.provider || 'gemini';

    if (dom.settingsAiInteractToggle) dom.settingsAiInteractToggle.checked = !!cfg.interactiveEnabled;
    if (dom.settingsAiAutoCompleteToggle) dom.settingsAiAutoCompleteToggle.checked = cfg.autoCompleteTasks !== false;
    if (dom.settingsAiProviderSelect) dom.settingsAiProviderSelect.value = p;
    if (dom.settingsGeminiKeyInput && dom.settingsGeminiKeyInput.value !== (sec.geminiKey || '')) {
      dom.settingsGeminiKeyInput.value = sec.geminiKey || '';
    }
    if (dom.settingsAntigravityKeyInput && dom.settingsAntigravityKeyInput.value !== (sec.geminiKey || '')) {
      dom.settingsAntigravityKeyInput.value = sec.geminiKey || '';
    }
    if (dom.settingsGeminiModelInput) dom.settingsGeminiModelInput.value = cfg.geminiModel || 'gemini-2.5-flash';
    if (dom.settingsClaudeKeyInput && dom.settingsClaudeKeyInput.value !== (sec.claudeKey || '')) {
      dom.settingsClaudeKeyInput.value = sec.claudeKey || '';
    }
    if (dom.settingsClaudeModelInput) dom.settingsClaudeModelInput.value = cfg.claudeModel || 'claude-sonnet-5-6';
    if (dom.settingsAntigravityUrlInput) dom.settingsAntigravityUrlInput.value = cfg.antigravityUrl || 'http://127.0.0.1:8765';
    if (dom.settingsAntigravityTokenInput) dom.settingsAntigravityTokenInput.value = sec.antigravityToken || '';

    if (dom.aiProviderPills) {
      dom.aiProviderPills.querySelectorAll('[data-ai-provider]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.aiProvider === p);
      });
    }

    if (dom.aiPanelGemini) dom.aiPanelGemini.style.display = p === 'gemini' ? 'flex' : 'none';
    if (dom.aiPanelClaude) dom.aiPanelClaude.style.display = p === 'claude' ? 'flex' : 'none';
    if (dom.aiPanelAntigravity) dom.aiPanelAntigravity.style.display = p === 'antigravity' ? 'flex' : 'none';
    const agMode = typeof window.TaskerAI.getAntigravityEffectiveMode === 'function'
      ? window.TaskerAI.getAntigravityEffectiveMode()
      : 'browser';
    if (dom.antigravityMcpBanner) {
      dom.antigravityMcpBanner.style.display = (p === 'antigravity' && agMode === 'mcp') ? 'block' : 'none';
    }

    if (dom.aiConnectionStatusPill) {
      const ready = window.TaskerAI.isProviderReady(p);
      if (p === 'antigravity' && agMode === 'mcp') {
        dom.aiConnectionStatusPill.className = 'ai-status-pill is-connected';
        dom.aiConnectionStatusPill.textContent = '● Connected via MCP · Antigravity AI';
      } else if (ready && cfg.interactiveEnabled) {
        dom.aiConnectionStatusPill.className = 'ai-status-pill is-connected';
        dom.aiConnectionStatusPill.textContent = `● Connected · ${window.TaskerAI.getProviderDisplayName(p)}`;
      } else if (ready && !cfg.interactiveEnabled) {
        dom.aiConnectionStatusPill.className = 'ai-status-pill is-paused';
        dom.aiConnectionStatusPill.textContent = '⏸ Paused';
      } else {
        dom.aiConnectionStatusPill.className = 'ai-status-pill is-disconnected';
        dom.aiConnectionStatusPill.textContent = 'Not connected';
      }
    }

    const hasMcp = !!(cfg.mcpKeyHash && sec.mcpApiKey);
    if (dom.mcpKeyDisplayRow) dom.mcpKeyDisplayRow.style.display = hasMcp ? 'flex' : 'none';
    if (dom.revokeMcpKeyBtn) dom.revokeMcpKeyBtn.style.display = hasMcp ? 'inline-flex' : 'none';
    if (dom.mcpApiKeyDisplay && hasMcp) dom.mcpApiKeyDisplay.value = sec.mcpApiKey;
    renderMcpSnippet(activeMcpClient);
  }

  // ==========================================
  // 8. RENDER & UI SYNC METHODS
  // ==========================================

  function renderAll() {
    const isHistoryView = state.activeView && state.activeView.type === 'history';
    if (dom.quickEntrySection) dom.quickEntrySection.style.display = isHistoryView ? 'none' : '';
    if (dom.taskControlsStrip) dom.taskControlsStrip.style.display = isHistoryView ? 'none' : '';
    if (dom.taskListSection) dom.taskListSection.style.display = isHistoryView ? 'none' : '';
    if (dom.historySection) dom.historySection.style.display = isHistoryView ? 'flex' : 'none';

    try { renderSidebarCounts(); } catch (err) { console.error('renderSidebarCounts error:', err); }
    try { renderFoldersList(); } catch (err) { console.error('renderFoldersList error:', err); }
    try { renderCategoriesList(); } catch (err) { console.error('renderCategoriesList error:', err); }
    try { renderTopHeader(); } catch (err) { console.error('renderTopHeader error:', err); }
    try { renderEntryChips(); } catch (err) { console.error('renderEntryChips error:', err); }
    if (isHistoryView) {
      try { renderHistoryView(); } catch (err) { console.error('renderHistoryView error:', err); }
    } else {
      try { renderTasks(); } catch (err) { console.error('renderTasks error:', err); }
    }
  }

  /**
   * Update sidebar counts for System Views
   */
  function renderSidebarCounts() {
    const total = state.tasks.length;
    const completed = state.tasks.filter(t => t.completed).length;
    const todayStr = getLocalDateString();
    const todayCount = state.tasks.filter(t => !t.completed && t.dueDate === todayStr).length;
    const importantCount = state.tasks.filter(t => !t.completed && (t.starred || t.priority === 'high')).length;
    const unassignedCount = state.tasks.filter(t => !t.completed && !t.folderId).length;

    dom.countAll.textContent = total;
    dom.countToday.textContent = todayCount;
    dom.countImportant.textContent = importantCount;
    dom.countCompleted.textContent = completed;
    if (dom.countUnassigned) {
      dom.countUnassigned.textContent = unassignedCount;
    }
    if (dom.countHistory) {
      dom.countHistory.textContent = Array.isArray(state.history) ? state.history.length : 0;
    }
    updateSettingsHistoryStatus();

    // Header progress arc & ratio
    const completionPercent = total === 0 ? 0 : Math.round((completed / total) * 100);
    dom.statsPillText.textContent = `${completed}/${total} done (${completionPercent}%)`;
    if (dom.headerProgressArc) {
      dom.headerProgressArc.setAttribute('stroke-dasharray', `${completionPercent}, 100`);
    }

    // Active system view highlight
    document.querySelectorAll('#systemViewsList .nav-item').forEach(btn => {
      const viewType = btn.dataset.view;
      if (state.activeView.type === viewType) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  /**
   * Render Folder items and nested Categories in Sidebar
   */
  function renderFoldersList() {
    if (!dom.foldersList) return;
    dom.foldersList.innerHTML = '';

    if (!Array.isArray(state.folders)) state.folders = [];
    if (!Array.isArray(state.tasks)) state.tasks = [];
    if (!Array.isArray(state.categories)) state.categories = [];
    if (!state.collapsedFolders || typeof state.collapsedFolders !== 'object') state.collapsedFolders = {};

    state.folders.forEach(folder => {
      if (!folder || !folder.id) return;
      ensureFolderCollaboration(folder);
      const isCollapsed = !!state.collapsedFolders[folder.id];
      const folderTasks = state.tasks.filter(t => t && t.folderId === folder.id && !t.completed);
      const isFolderActive = state.activeView && state.activeView.type === 'folder' && state.activeView.id === folder.id;
      const childCategories = state.categories.filter(c => c && c.folderId === folder.id);
      const hasMemberActivity = state.tasks.some(t => t && t.folderId === folder.id && t.memberCompleted);

      const group = document.createElement('div');
      group.className = `folder-group ${isCollapsed ? 'collapsed' : ''}`;

      const isCollab = isFolderCollaborative(folder);
      const isVisitor = isUserVisitorForFolder(folder);
      const folderColor = isCollab ? COLLAB_PROJECT_COLOR : (folder.color || '#6366f1');
      const folderName = folder.name || 'Unnamed Folder';
      const folderIcon = folder.icon || '📁';

      // 1. Folder Header Row with Member Activity Glow & Special Collaborative Color
      const headerRow = document.createElement('div');
      headerRow.className = `folder-header-row ${isFolderActive ? 'active' : ''} ${isCollab ? 'is-collaborative' : ''} ${hasMemberActivity ? 'member-completed-glow' : ''}`;
      headerRow.innerHTML = `
        <div class="folder-item-left" style="display: flex; align-items: center; flex: 1; min-width: 0;">
          <button class="folder-toggle-btn" title="${isCollapsed ? 'Expand folder' : 'Collapse folder'}">
            ${isCollapsed ? '▶' : '▼'}
          </button>
          <span class="folder-badge-icon" style="background-color: ${folderColor}22; color: ${folderColor}; margin-right: 8px;">
            ${folderIcon}
          </span>
          <span class="nav-label" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(folderName)}</span>
          ${folder.aiEnabled ? '<span title="AI Teammate Active" style="margin-left:4px;font-size:0.75rem;">🤖</span>' : ''}
          ${isCollab ? '<span class="collab-badge-pill" title="Collaborative Project (Special Color)"><span class="collab-pulse-dot"></span>COLLAB</span>' : ''}
          ${hasMemberActivity ? '<span class="folder-glow-indicator" title="Member completed a task in this project!"></span>' : ''}
        </div>
        <span class="nav-count">${folderTasks.length}</span>
        <div class="folder-actions-hover">
          ${!isVisitor ? `<button class="mini-action-btn invite-folder-btn" title="Invite Member to ${escapeHtml(folder.name)}">👥</button>` : ''}
          ${!isVisitor ? '<button class="mini-action-btn add-cat-in-folder-btn" title="Add category inside this folder">➕</button>' : ''}
          ${!isVisitor ? '<button class="mini-action-btn edit-folder-btn" title="Edit folder">✏️</button>' : ''}
          <button class="mini-action-btn delete delete-folder-btn" title="${isVisitor ? 'Leave project' : 'Delete folder'}">🗑️</button>
        </div>
      `;

      // Toggle collapse/expand
      headerRow.querySelector('.folder-toggle-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        state.collapsedFolders[folder.id] = !state.collapsedFolders[folder.id];
        renderFoldersList();
      });

      // Select folder view on click
      headerRow.querySelector('.folder-item-left').addEventListener('click', (e) => {
        if (e.target.closest('.folder-toggle-btn')) return;
        state.activeView = { type: 'folder', id: folder.id };
        state.entry.folderId = folder.id;
        renderAll();
        SoundFX.folderSwitch();
        closeMobileSidebar();
      });

      // Add Category inside this folder
      const addCatBtn = headerRow.querySelector('.add-cat-in-folder-btn');
      if (addCatBtn) {
        addCatBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openCategoryModal(null, folder.id);
        });
      }

      // Quick Invite member to folder
      const quickInviteBtn = headerRow.querySelector('.invite-folder-btn');
      if (quickInviteBtn) {
        quickInviteBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openInviteModal(folder);
        });
      }

      // Edit folder
      const editFolderBtn = headerRow.querySelector('.edit-folder-btn');
      if (editFolderBtn) {
        editFolderBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openFolderModal(folder);
        });
      }

      // Delete / Leave folder
      headerRow.querySelector('.delete-folder-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        confirmDeleteFolder(folder);
      });

      group.appendChild(headerRow);

      // 2. Nested Child Categories Container
      const nestedCatContainer = document.createElement('div');
      nestedCatContainer.className = 'folder-categories-nested';

      childCategories.forEach(cat => {
        const catTaskCount = state.tasks.filter(t => t.categoryId === cat.id && !t.completed).length;
        const isCatActive = state.activeView.type === 'category' && state.activeView.id === cat.id;

        const catItem = document.createElement('div');
        catItem.className = `nested-category-item ${isCatActive ? 'active' : ''}`;
        catItem.innerHTML = `
          <div class="category-item-left" style="display: flex; align-items: center; flex: 1; min-width: 0; gap: 6px;">
            <span class="category-dot" style="background-color: ${cat.color};"></span>
            <span class="category-icon-sym" style="font-size: 0.85rem;">${cat.icon || '🏷️'}</span>
            <span class="nav-label" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(cat.name)}</span>
          </div>
          <span class="nav-count">${catTaskCount}</span>
          ${!isVisitor ? `<div class="folder-actions-hover">
            <button class="mini-action-btn edit-cat-btn" title="Edit category">✏️</button>
            <button class="mini-action-btn delete delete-cat-btn" title="Delete category">🗑️</button>
          </div>` : ''}
        `;

        catItem.querySelector('.category-item-left').addEventListener('click', () => {
          state.activeView = { type: 'category', id: cat.id };
          state.entry.categoryId = cat.id;
          state.entry.folderId = folder.id;
          renderAll();
          SoundFX.click();
          closeMobileSidebar();
        });

        const editCatBtn = catItem.querySelector('.edit-cat-btn');
        if (editCatBtn) {
          editCatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openCategoryModal(cat);
          });
        }

        const delCatBtn = catItem.querySelector('.delete-cat-btn');
        if (delCatBtn) {
          delCatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            confirmDeleteCategory(cat);
          });
        }

        nestedCatContainer.appendChild(catItem);
      });

      // Quick inline "+ Add Category" button under the folder (hidden for Visitors)
      if (!isVisitor) {
        const addSubBtn = document.createElement('button');
        addSubBtn.className = 'add-category-sub-btn';
        addSubBtn.textContent = t('add_category_inside');
        addSubBtn.addEventListener('click', () => {
          openCategoryModal(null, folder.id);
        });
        nestedCatContainer.appendChild(addSubBtn);
      }

      group.appendChild(nestedCatContainer);
      dom.foldersList.appendChild(group);
    });

    // 3. General Categories (categories with No Folder)
    const generalCategories = state.categories.filter(c => !c.folderId || !state.folders.some(f => f.id === c.folderId));
    if (generalCategories.length > 0) {
      const genGroup = document.createElement('div');
      genGroup.className = 'folder-group';
      genGroup.style.marginTop = '8px';

      const genHeader = document.createElement('div');
      genHeader.className = 'dropdown-sub-header';
      genHeader.style.padding = '4px 8px';
      genHeader.textContent = t('general_categories');
      genGroup.appendChild(genHeader);

      const genNested = document.createElement('div');
      genNested.className = 'folder-categories-nested';
      genNested.style.marginLeft = '8px';
      genNested.style.borderLeft = '1.5px solid rgba(255, 255, 255, 0.05)';

      generalCategories.forEach(cat => {
        const catTaskCount = state.tasks.filter(t => t.categoryId === cat.id && !t.completed).length;
        const isCatActive = state.activeView.type === 'category' && state.activeView.id === cat.id;

        const catItem = document.createElement('div');
        catItem.className = `nested-category-item ${isCatActive ? 'active' : ''}`;
        catItem.innerHTML = `
          <div class="category-item-left" style="display: flex; align-items: center; flex: 1; min-width: 0; gap: 6px;">
            <span class="category-dot" style="background-color: ${cat.color};"></span>
            <span class="category-icon-sym" style="font-size: 0.85rem;">${cat.icon || '🏷️'}</span>
            <span class="nav-label" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(cat.name)}</span>
          </div>
          <span class="nav-count">${catTaskCount}</span>
          <div class="folder-actions-hover">
            <button class="mini-action-btn edit-cat-btn" title="Edit category">✏️</button>
            <button class="mini-action-btn delete delete-cat-btn" title="Delete category">🗑️</button>
          </div>
        `;

        catItem.querySelector('.category-item-left').addEventListener('click', () => {
          state.activeView = { type: 'category', id: cat.id };
          state.entry.categoryId = cat.id;
          state.entry.folderId = '';
          renderAll();
          SoundFX.click();
          closeMobileSidebar();
        });

        catItem.querySelector('.edit-cat-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          openCategoryModal(cat);
        });

        catItem.querySelector('.delete-cat-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          confirmDeleteCategory(cat);
        });

        genNested.appendChild(catItem);
      });

      genGroup.appendChild(genNested);
      dom.foldersList.appendChild(genGroup);
    }
  }

  /**
   * Render Category items in Sidebar (Backwards compatibility)
   */
  function renderCategoriesList() {
    if (dom.categoriesList) {
      dom.categoriesList.innerHTML = '';
    }
  }

  /**
   * Render Top Header Info & Active Filter Badges
   */
  function renderTopHeader() {
    let title = t('view_all');
    let badge = 'Workspace';
    let desc = 'Showing all open & completed items across your projects';

    if (state.activeView.type === 'today') {
      badge = 'Smart View';
      title = t('view_today');
      desc = 'Tasks scheduled for completion today';
    } else if (state.activeView.type === 'important') {
      badge = 'Smart View';
      title = t('view_important');
      desc = 'Urgent action items requiring your high attention';
    } else if (state.activeView.type === 'completed') {
      badge = 'Archive';
      title = t('view_completed');
      desc = 'All finished achievements across your folders';
    } else if (state.activeView.type === 'unassigned') {
      badge = 'Inbox';
      title = t('view_unassigned');
      desc = 'Tasks not organized into any folder or project';
    } else if (state.activeView.type === 'history') {
      badge = t('history_badge');
      title = t('view_history');
      desc = t('history_desc');
    } else if (state.activeView.type === 'folder') {
      const folder = state.folders.find(f => f.id === state.activeView.id);
      if (folder) {
        ensureFolderCollaboration(folder);
        const isCollab = isFolderCollaborative(folder);
        const user = getCurrentUserIdentity(folder);
        const isHost = user && user.role === 'host';
        const isVisitor = user && (user.role === 'visitor' || user.role === 'viewer');

        if (isCollab) {
          badge = isVisitor ? '👁️ VISITOR ACCESS (VIEW-ONLY)' : 'COLLABORATIVE PROJECT';
        } else {
          badge = `Project: ${folder.icon}`;
        }
        title = folder.name;
        desc = folder.desc || (isCollab ? `Shared collaborative project • ${folder.members.length} members` : `All tasks assigned to project ${folder.name}`);

        if (dom.projectCollabHeaderActions) {
          dom.projectCollabHeaderActions.style.display = 'inline-flex';
        }
        if (dom.toggleCollabBtn) {
          dom.toggleCollabBtn.style.display = isHost ? 'inline-flex' : 'none';
          if (isCollab) {
            dom.toggleCollabBtn.classList.add('is-collab-active');
            if (dom.toggleCollabIcon) dom.toggleCollabIcon.textContent = '🔒';
            if (dom.toggleCollabText) dom.toggleCollabText.textContent = 'Turn Off Collab';
            dom.toggleCollabBtn.title = 'Turn off collaboration for this project';
          } else {
            dom.toggleCollabBtn.classList.remove('is-collab-active');
            if (dom.toggleCollabIcon) dom.toggleCollabIcon.textContent = '👥';
            if (dom.toggleCollabText) dom.toggleCollabText.textContent = 'Enable Collab';
            dom.toggleCollabBtn.title = 'Turn on collaboration for this project';
          }
        }
        if (dom.toggleProjectAiBtn) {
          dom.toggleProjectAiBtn.style.display = (isCollab && !isVisitor) ? 'inline-flex' : 'none';
          dom.toggleProjectAiBtn.classList.toggle('is-ai-active', !!folder.aiEnabled);
          if (dom.toggleProjectAiText) {
            dom.toggleProjectAiText.textContent = folder.aiEnabled ? t('btn_ai_active') : t('btn_add_ai_project');
          }
        }
        if (dom.viewHeaderInviteBtn) {
          dom.viewHeaderInviteBtn.style.display = (isCollab && isHost) ? 'inline-flex' : 'none';
        }
        if (dom.viewHeaderChatBtn) {
          dom.viewHeaderChatBtn.style.display = isCollab ? 'inline-flex' : 'none';
          const unread = getUnreadChatCount(folder);
          dom.viewHeaderChatBtn.classList.toggle('has-unread', unread > 0 && !(state.isChatOpen && state.activeCollabFolderId === folder.id));
        }
        if (dom.collaboratorAvatarStack) {
          dom.collaboratorAvatarStack.style.display = isCollab ? 'inline-flex' : 'none';
          dom.collaboratorAvatarStack.innerHTML = '';
          if (isCollab && Array.isArray(folder.members)) {
            const maxAvatars = 4;
            folder.members.slice(0, maxAvatars).forEach(m => {
              const av = document.createElement('span');
              av.className = 'collab-avatar-circle';
              av.style.backgroundColor = m.avatarColor || '#6366f1';
              av.title = `${m.name} (${m.role})`;
              av.textContent = (m.name || '?').charAt(0).toUpperCase();
              dom.collaboratorAvatarStack.appendChild(av);
            });
            if (folder.aiEnabled) {
              const aiAv = document.createElement('span');
              aiAv.className = 'collab-avatar-circle is-ai';
              aiAv.title = `${getActiveAiLabel(folder)} (AI Teammate)`;
              aiAv.textContent = '🤖';
              dom.collaboratorAvatarStack.appendChild(aiAv);
            }
            if (folder.members.length > maxAvatars) {
              const more = document.createElement('span');
              more.className = 'collab-avatar-circle stack-more';
              more.textContent = `+${folder.members.length - maxAvatars}`;
              dom.collaboratorAvatarStack.appendChild(more);
            }
          }
        }
        if (dom.viewHeaderChatCount) {
          const unread = getUnreadChatCount(folder);
          const chatCount = Array.isArray(folder.chat) ? folder.chat.length : 0;
          const badgeNum = unread > 0 ? unread : chatCount;
          dom.viewHeaderChatCount.textContent = badgeNum;
          dom.viewHeaderChatCount.style.display = badgeNum > 0 ? 'inline-flex' : 'none';
        }
      }
    }

    if (state.activeView.type !== 'folder') {
      if (dom.projectCollabHeaderActions) {
        dom.projectCollabHeaderActions.style.display = 'none';
      }
    }
    if (state.activeView.type === 'category') {
      const cat = state.categories.find(c => c.id === state.activeView.id);
      if (cat) {
        const parentFolder = state.folders.find(f => f.id === cat.folderId);
        badge = parentFolder ? `${parentFolder.name} > ${cat.icon} ${cat.name}` : `Category: ${cat.icon}`;
        title = `${cat.name}`;
        desc = parentFolder ? `Tasks in category #${cat.name} inside folder "${parentFolder.name}"` : `All tasks classified under #${cat.name}`;
      }
    }

    const currentCollabFolder = getCurrentViewCollabFolder();
    const isCollabFolder = !!currentCollabFolder;

    if (isCollabFolder) {
      const curRoleUser = getCurrentUserIdentity(currentCollabFolder);
      const isVisitorBadge = curRoleUser && (curRoleUser.role === 'visitor' || curRoleUser.role === 'viewer');
      dom.currentViewBadge.className = 'view-tag collab-view-badge';
      dom.currentViewBadge.innerHTML = isVisitorBadge
        ? '<span class="collab-pulse-dot"></span><span>👁️ VISITOR ACCESS (VIEW-ONLY)</span>'
        : '<span class="collab-pulse-dot"></span><span>COLLABORATIVE PROJECT</span>';
    } else {
      dom.currentViewBadge.className = 'view-tag';
      dom.currentViewBadge.textContent = badge;
    }
    dom.currentViewTitle.textContent = title;
    dom.currentViewDescription.textContent = desc;

    // Floating Chat Widget: Project Chat when inside a collaborative folder/category,
    // or Personal AI Assistant Chat when AI Interaction is enabled in Settings!
    const hasMcpBridge = !!(window.TaskerAI && typeof window.TaskerAI.isMcpBridgeActive === 'function' && window.TaskerAI.isMcpBridgeActive());
    const showPersonalAiChat = !isCollabFolder && (isAiInteractiveEnabled() || hasMcpBridge);
    const showChatWidget = isCollabFolder || showPersonalAiChat;

    if (dom.projectChatWidget) {
      if (showChatWidget) {
        const targetChatId = isCollabFolder ? currentCollabFolder.id : '__personal_ai__';
        if (state.activeCollabFolderId && state.activeCollabFolderId !== targetChatId) {
          broadcastCurrentTyping(false, state.activeCollabFolderId);
        }
        const chatTargetChanged = state.activeCollabFolderId !== targetChatId;
        state.activeCollabFolderId = targetChatId;

        dom.projectChatWidget.style.display = 'flex';
        dom.projectChatWidget.classList.add('is-visible');
        if (dom.chatFloatingLabel) {
          const personalLabel = (!isAiInteractiveEnabled() && hasMcpBridge)
            ? 'Ask Antigravity AI'
            : `Ask ${getActiveAiLabel(null)}`;
          dom.chatFloatingLabel.textContent = isCollabFolder
            ? `${currentCollabFolder.name} Chat`
            : personalLabel;
        }
        if (dom.chatUnreadDot) {
          const unread = isCollabFolder ? getUnreadChatCount(currentCollabFolder) : 0;
          dom.chatUnreadDot.style.display = (!state.isChatOpen && unread > 0) ? 'block' : 'none';
        }
        if (state.isChatOpen) {
          if (dom.chatWindow) dom.chatWindow.style.display = 'flex';
          if (dom.chatFloatingBtn) dom.chatFloatingBtn.style.display = 'none';
          if (chatTargetChanged) {
            if (isCollabFolder) {
              markChatRead(currentCollabFolder.id);
              renderProjectChat(currentCollabFolder, true);
              renderTypingIndicator(currentCollabFolder.id);
            } else {
              renderProjectChat('__personal_ai__', true);
              renderTypingIndicator('__personal_ai__');
            }
          }
        } else {
          if (dom.chatWindow) dom.chatWindow.style.display = 'none';
          if (dom.chatFloatingBtn) dom.chatFloatingBtn.style.display = 'inline-flex';
        }
      } else {
        if (state.isChatOpen && state.activeCollabFolderId) {
          broadcastCurrentTyping(false, state.activeCollabFolderId);
        }
        dom.projectChatWidget.style.display = 'none';
        dom.projectChatWidget.classList.remove('is-visible');
        if (dom.chatWindow) dom.chatWindow.style.display = 'none';
        state.isChatOpen = false;
        state.activeCollabFolderId = null;
      }
    }

    document.body.classList.toggle('has-chat-pill', showChatWidget && !state.isChatOpen);
    document.body.classList.toggle('has-chat-open', showChatWidget && state.isChatOpen);

    // Active filter tags strip
    dom.activeFilterTags.innerHTML = '';

    // If searching
    if (state.searchQuery) {
      const searchTag = createFilterBadge(`Search: "${state.searchQuery}"`, () => {
        state.searchQuery = '';
        dom.taskSearchInput.value = '';
        renderAll();
      });
      dom.activeFilterTags.appendChild(searchTag);
    }

    // If active view is unassigned, folder, or category
    if (state.activeView.type === 'unassigned') {
      const tag = createFilterBadge('📂 No Folder', () => {
        state.activeView = { type: 'all', id: null };
        renderAll();
      });
      dom.activeFilterTags.appendChild(tag);
    } else if (state.activeView.type === 'folder') {
      const folder = state.folders.find(f => f.id === state.activeView.id);
      if (folder) {
        const tag = createFilterBadge(`📁 ${folder.name}`, () => {
          state.activeView = { type: 'all', id: null };
          renderAll();
        });
        dom.activeFilterTags.appendChild(tag);
      }
    } else if (state.activeView.type === 'category') {
      const cat = state.categories.find(c => c.id === state.activeView.id);
      if (cat) {
        const tag = createFilterBadge(`🏷️ ${cat.name}`, () => {
          state.activeView = { type: 'all', id: null };
          renderAll();
        });
        dom.activeFilterTags.appendChild(tag);
      }
    }
  }

  function createFilterBadge(text, onRemove) {
    const span = document.createElement('span');
    span.className = 'filter-chip-badge';
    span.innerHTML = `<span>${escapeHtml(text)}</span><button class="filter-chip-remove" title="Clear filter">×</button>`;
    span.querySelector('.filter-chip-remove').addEventListener('click', onRemove);
    return span;
  }

  /**
   * Sync Quick-Add Chips with current state.entry (Allow No Folder & No Category)
   */
  function renderEntryChips() {
    // 1. Folder Chip
    const activeFolder = state.folders.find(f => f.id === state.entry.folderId);
    if (activeFolder) {
      const isCollab = isFolderCollaborative(activeFolder);
      if (dom.entryFolderBtn) dom.entryFolderBtn.classList.toggle('is-collab', isCollab);
      dom.entryFolderIcon.textContent = activeFolder.icon || '📁';
      dom.entryFolderLabel.textContent = `${t('folder_prefix')}${activeFolder.name}${isCollab ? ' (👥)' : ''}`;
    } else {
      if (dom.entryFolderBtn) dom.entryFolderBtn.classList.remove('is-collab');
      state.entry.folderId = '';
      dom.entryFolderIcon.textContent = '📂';
      dom.entryFolderLabel.textContent = t('no_folder');
    }

    // Populate Folder Dropdown
    dom.entryFolderDropdown.innerHTML = '';

    // None Option
    const noneFolderBtn = document.createElement('button');
    noneFolderBtn.type = 'button';
    noneFolderBtn.className = `dropdown-item ${!state.entry.folderId ? 'active' : ''}`;
    noneFolderBtn.innerHTML = `<span>📂</span><span>${t('no_folder')}</span>`;
    noneFolderBtn.addEventListener('click', () => {
      state.entry.folderId = '';
      renderEntryChips();
      closeAllDropdowns();
      SoundFX.chipSelect();
    });
    dom.entryFolderDropdown.appendChild(noneFolderBtn);

    state.folders.forEach(f => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dropdown-item ${f.id === state.entry.folderId ? 'active' : ''}`;
      btn.innerHTML = `<span>${f.icon || '📁'}</span><span>${escapeHtml(f.name)}</span>`;
      btn.addEventListener('click', () => {
        state.entry.folderId = f.id;
        renderEntryChips();
        closeAllDropdowns();
        SoundFX.chipSelect();
      });
      dom.entryFolderDropdown.appendChild(btn);
    });

    // 2. Category Chip
    const activeCat = state.categories.find(c => c.id === state.entry.categoryId);
    if (activeCat) {
      dom.entryCategoryDot.style.backgroundColor = activeCat.color;
      dom.entryCategoryLabel.textContent = `${activeCat.icon} ${activeCat.name}`;
    } else {
      state.entry.categoryId = '';
      dom.entryCategoryDot.style.backgroundColor = 'transparent';
      dom.entryCategoryLabel.textContent = t('no_category');
    }

    // Populate Category Dropdown
    dom.entryCategoryDropdown.innerHTML = '';

    // None Option
    const noneCatBtn = document.createElement('button');
    noneCatBtn.type = 'button';
    noneCatBtn.className = `dropdown-item ${!state.entry.categoryId ? 'active' : ''}`;
    noneCatBtn.innerHTML = `
      <span class="chip-color-dot" style="background-color: transparent; border: 1px dashed var(--text-dim);"></span>
      <span>🏷️</span>
      <span>${t('no_category')}</span>
    `;
    noneCatBtn.addEventListener('click', () => {
      state.entry.categoryId = '';
      renderEntryChips();
      closeAllDropdowns();
      SoundFX.chipSelect();
    });
    dom.entryCategoryDropdown.appendChild(noneCatBtn);

    // If folder is chosen, group categories in that folder first
    const folderCats = state.entry.folderId 
      ? state.categories.filter(c => c.folderId === state.entry.folderId)
      : [];
    const otherCats = state.entry.folderId 
      ? state.categories.filter(c => c.folderId !== state.entry.folderId)
      : state.categories;

    function appendCatBtn(c) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dropdown-item ${c.id === state.entry.categoryId ? 'active' : ''}`;
      btn.innerHTML = `
        <span class="chip-color-dot" style="background-color: ${c.color}"></span>
        <span>${c.icon || '🏷️'}</span>
        <span>${escapeHtml(c.name)}</span>
      `;
      btn.addEventListener('click', () => {
        state.entry.categoryId = c.id;
        renderEntryChips();
        closeAllDropdowns();
        SoundFX.chipSelect();
      });
      dom.entryCategoryDropdown.appendChild(btn);
    }

    if (folderCats.length > 0) {
      const folderHdr = document.createElement('div');
      folderHdr.className = 'dropdown-sub-header';
      folderHdr.textContent = 'In Current Folder';
      dom.entryCategoryDropdown.appendChild(folderHdr);
      folderCats.forEach(appendCatBtn);

      if (otherCats.length > 0) {
        const otherHdr = document.createElement('div');
        otherHdr.className = 'dropdown-sub-header';
        otherHdr.textContent = 'Other Categories';
        dom.entryCategoryDropdown.appendChild(otherHdr);
        otherCats.forEach(appendCatBtn);
      }
    } else {
      otherCats.forEach(appendCatBtn);
    }

    // 3. Priority Chip
    const prio = state.entry.priority || 'medium';
    dom.entryPriorityDot.className = `priority-dot priority-${prio}`;
    const prioLabels = { low: t('prio_low'), medium: t('prio_normal'), high: t('prio_urgent') };
    dom.entryPriorityLabel.textContent = `${t('priority_prefix')}${prioLabels[prio]}`;

    // 4. Due Date
    if (state.entry.dueDate) {
      dom.entryDueDateLabel.textContent = formatDuePretty(state.entry.dueDate);
      dom.entryDueDateInput.value = state.entry.dueDate;
      if (dom.metaDateWrap) dom.metaDateWrap.classList.add('has-date');
      if (dom.clearEntryDueDateBtn) dom.clearEntryDueDateBtn.style.display = 'flex';
    } else {
      dom.entryDueDateLabel.textContent = t('no_due_date');
      dom.entryDueDateInput.value = '';
      if (dom.metaDateWrap) dom.metaDateWrap.classList.remove('has-date');
      if (dom.clearEntryDueDateBtn) dom.clearEntryDueDateBtn.style.display = 'none';
    }
  }

  /**
   * Filter and Sort tasks and render to container
   */
  function renderTasks() {
    let tasks = [...state.tasks];

    // 1. Filter by Active View
    if (state.activeView.type === 'today') {
      const todayStr = getLocalDateString();
      tasks = tasks.filter(t => t.dueDate === todayStr);
    } else if (state.activeView.type === 'important') {
      tasks = tasks.filter(t => t.starred || t.priority === 'high');
    } else if (state.activeView.type === 'completed') {
      tasks = tasks.filter(t => t.completed);
    } else if (state.activeView.type === 'unassigned') {
      tasks = tasks.filter(t => !t.folderId);
    } else if (state.activeView.type === 'folder') {
      tasks = tasks.filter(t => t.folderId === state.activeView.id);
    } else if (state.activeView.type === 'category') {
      tasks = tasks.filter(t => t.categoryId === state.activeView.id);
    }

    // 2. Filter by State (All / Active / Completed)
    if (state.filterState === 'active') {
      tasks = tasks.filter(t => !t.completed);
    } else if (state.filterState === 'completed') {
      tasks = tasks.filter(t => t.completed);
    }

    // 3. Search query filter
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      tasks = tasks.filter(t => {
        const folder = state.folders.find(f => f.id === t.folderId);
        const cat = state.categories.find(c => c.id === t.categoryId);
        const attMatch = Array.isArray(t.attachments) && t.attachments.some(a => a && a.name && a.name.toLowerCase().includes(q));
        return (
          t.title.toLowerCase().includes(q) ||
          (t.notes && t.notes.toLowerCase().includes(q)) ||
          (folder && folder.name.toLowerCase().includes(q)) ||
          (cat && cat.name.toLowerCase().includes(q)) ||
          attMatch
        );
      });
    }

    // 4. Sorting
    tasks.sort((a, b) => {
      // Always put incomplete tasks first unless viewing completed exclusively
      if (state.activeView.type !== 'completed' && state.filterState !== 'completed') {
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }
      }

      // Starred on top
      if (a.starred !== b.starred) {
        return a.starred ? -1 : 1;
      }

      function getTaskTime(val) {
        if (!val) return 0;
        if (typeof val === 'number') return val;
        if (typeof val.toMillis === 'function') return val.toMillis();
        const num = new Date(val).getTime();
        return isNaN(num) ? 0 : num;
      }
      if (state.sortBy === 'created-asc') {
        return getTaskTime(a.createdAt) - getTaskTime(b.createdAt);
      } else if (state.sortBy === 'priority-desc') {
        const weights = { high: 3, medium: 2, low: 1 };
        return (weights[b.priority] || 2) - (weights[a.priority] || 2);
      } else if (state.sortBy === 'due-asc') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return (a.dueDate || '').localeCompare(b.dueDate || '');
      } else if (state.sortBy === 'title-asc') {
        return (a.title || '').localeCompare(b.title || '');
      } else {
        // default: created-desc
        return getTaskTime(b.createdAt) - getTaskTime(a.createdAt);
      }
    });

    dom.taskListContainer.innerHTML = '';

    if (tasks.length === 0) {
      dom.emptyState.style.display = 'block';
    } else {
      dom.emptyState.style.display = 'none';
      tasks.forEach(task => {
        dom.taskListContainer.appendChild(createTaskElement(task));
      });
    }
  }

  /**
   * Create single Task DOM node
   */
  const NOTE_CHECKLIST_RE = /^(\s*(?:[-*]\s*)?)\[([ xX])\](\s+)(.+)$/;

  function linkifyEscapedText(rawStr) {
    const escaped = escapeHtml(rawStr || '');
    return escaped.replace(/(https?:\/\/[^\s<>&"']+)/gi, (url) => {
      return `<a class="task-note-link" href="${url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${url}</a>`;
    });
  }

  function parseNoteSubtaskStats(notes) {
    if (!notes || typeof notes !== 'string') return { total: 0, done: 0 };
    let total = 0;
    let done = 0;
    notes.split(/\r?\n/).forEach(line => {
      const m = line.match(NOTE_CHECKLIST_RE);
      if (m) {
        total++;
        if (m[2].toLowerCase() === 'x') done++;
      }
    });
    return { total, done };
  }

  function renderInteractiveTaskNotes(container, task, isVisitor) {
    if (!container || !task || !task.notes) return;
    const lines = String(task.notes).split(/\r?\n/);
    let currentChecklistWrap = null;

    lines.forEach((line, lineIdx) => {
      const m = line.match(NOTE_CHECKLIST_RE);
      if (m) {
        if (!currentChecklistWrap) {
          currentChecklistWrap = document.createElement('div');
          currentChecklistWrap.className = 'task-note-checklist';
          container.appendChild(currentChecklistWrap);
        }
        const isChecked = m[2].toLowerCase() === 'x';
        const label = document.createElement('label');
        label.className = `task-note-check-item${isChecked ? ' is-checked' : ''}`;
        label.addEventListener('click', (e) => e.stopPropagation());

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = isChecked;
        cb.disabled = !!isVisitor;
        cb.addEventListener('change', () => {
          const allLines = String(task.notes || '').split(/\r?\n/);
          const lm = (allLines[lineIdx] || '').match(NOTE_CHECKLIST_RE);
          if (lm) {
            allLines[lineIdx] = `${lm[1]}[${cb.checked ? 'x' : ' '}]${lm[3]}${lm[4]}`;
            task.notes = allLines.join('\n');
            saveState(false, true);
            SoundFX.chipSelect();
            renderAll();
          }
        });

        const textSpan = document.createElement('span');
        textSpan.innerHTML = linkifyEscapedText(m[4]);
        label.appendChild(cb);
        label.appendChild(textSpan);
        currentChecklistWrap.appendChild(label);
      } else {
        currentChecklistWrap = null;
        if (line.trim().length === 0) return;
        const p = document.createElement('div');
        p.innerHTML = linkifyEscapedText(line);
        container.appendChild(p);
      }
    });
  }

  function createTaskElement(task) {
    const el = document.createElement('div');
    const isMemberDone = !!task.memberCompleted;
    el.className = `task-item ${task.completed ? 'completed' : ''} ${isMemberDone ? 'member-completed' : ''}`;
    el.dataset.id = task.id;

    const folder = task.folderId ? state.folders.find(f => f.id === task.folderId) : null;
    const category = task.categoryId ? state.categories.find(c => c.id === task.categoryId) : null;

    let folderBadgeHtml = '';
    if (folder) {
      folderBadgeHtml = `
        <span class="tag-badge folder-badge" title="Filter by folder: ${escapeHtml(folder.name)}">
          <span>${folder.icon || '📁'}</span>
          <span>${escapeHtml(folder.name)}</span>
        </span>
      `;
    }

    let categoryBadgeHtml = '';
    if (category) {
      categoryBadgeHtml = `
        <span class="tag-badge category-badge" style="background-color: ${category.color}18; color: ${category.color}; border-color: ${category.color}35;" title="Filter by category: ${escapeHtml(category.name)}">
          <span>${category.icon || '🏷️'}</span>
          <span>${escapeHtml(category.name)}</span>
        </span>
      `;
    }

    // Due date badge formatting
    let dueBadgeHtml = '';
    if (task.dueDate) {
      const todayStr = getLocalDateString();
      let dueClass = '';
      if (!task.completed) {
        if (task.dueDate < todayStr) dueClass = 'overdue';
        else if (task.dueDate === todayStr) dueClass = 'today';
      }
      dueBadgeHtml = `<span class="tag-badge due-badge ${dueClass}">📅 ${formatDuePretty(task.dueDate)}</span>`;
    }

    // Completed date badge formatting
    let completedBadgeHtml = '';
    if (task.completed) {
      const tooltip = task.completedAt ? `Completed on ${formatFullDateTime(task.completedAt)}` : 'Completed task';
      const text = task.completedAt ? formatCompletedPretty(task.completedAt) : 'Completed';
      completedBadgeHtml = `<span class="tag-badge completed-badge" title="${tooltip}">✅ ${text}</span>`;
    }

    // Priority badge
    const priorityLabels = { high: 'Urgent', medium: 'Normal', low: 'Low' };
    const normPrio = task.priority === 'normal' ? 'medium' : (task.priority || 'medium');
    const priorityBadgeHtml = `<span class="tag-badge priority-badge p-${normPrio}">${priorityLabels[normPrio] || 'Normal'}</span>`;

    const atts = Array.isArray(task.attachments) ? task.attachments : [];
    const attCountBadgeHtml = atts.length > 0
      ? `<span class="tag-badge due-badge" title="${atts.length} ${t('attach_count_label')}">📎 ${atts.length}</span>`
      : '';

    const subtaskStats = parseNoteSubtaskStats(task.notes);
    const subtaskBadgeHtml = subtaskStats.total > 0
      ? `<span class="tag-badge due-badge subtask-progress-badge${subtaskStats.done === subtaskStats.total ? ' all-done' : ''}" title="Subtasks completed">☑️ ${subtaskStats.done}/${subtaskStats.total}</span>`
      : '';

    const aiWorkingHtml = task.aiStatus === 'working'
      ? `<span class="tag-badge task-ai-working-badge">🤖 ${escapeHtml(t('ai_working'))}</span>`
      : '';

    const isVisitor = folder ? isUserVisitorForFolder(folder) : false;

    el.innerHTML = `
      <div class="task-checkbox-wrap">
        <button class="task-checkbox" aria-label="Toggle task status" title="${task.completed ? 'Mark active' : 'Mark complete'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>
      </div>

      <div class="task-body">
        <span class="task-title">${escapeHtml(task.title)}</span>
        ${task.notes ? '<div class="task-notes"></div>' : ''}
        ${atts.length > 0 ? '<div class="task-attachments-row"></div>' : ''}
        ${(task.aiOutput || (Array.isArray(task.aiSteps) && task.aiSteps.length)) ? `
          <div class="task-ai-card">
            <div class="task-ai-card-header">
              <span class="task-ai-card-title">🤖 <span>${escapeHtml(task.aiSummary || t('ai_done_badge'))}</span></span>
              <div class="task-ai-card-actions">
                <button type="button" class="task-ai-copy-btn" title="Copy AI output">Copy</button>
                <span class="task-ai-chevron">▾</span>
              </div>
            </div>
            <div class="task-ai-card-body">
              ${task.aiOutput ? `<div class="task-ai-output">${escapeHtml(task.aiOutput)}</div>` : ''}
              <div class="task-ai-steps"></div>
            </div>
          </div>
        ` : ''}

        <div class="task-tags-row">
          ${folderBadgeHtml}
          ${categoryBadgeHtml}
          ${priorityBadgeHtml}
          ${dueBadgeHtml}
          ${subtaskBadgeHtml}
          ${attCountBadgeHtml}
          ${aiWorkingHtml}
          ${completedBadgeHtml}
          ${(isMemberDone && task.completedBy) ? `<span class="tag-badge member-completed-tag" title="Completed by member ${escapeHtml(task.completedBy.name || task.completedBy.email)} on ${formatFullDateTime(task.completedAt)}">🔵 Completed by ${escapeHtml(task.completedBy.name || task.completedBy.email)} (Member)</span>` : ''}
        </div>
      </div>

      <div class="task-actions">
        ${isMemberDone ? `<button class="action-icon-btn glow-ack-btn" title="Acknowledge member completion (dismiss blue glow)">✨</button>` : ''}
        ${!isVisitor ? `<button class="action-icon-btn ai-run-btn" title="${escapeHtml(t('btn_run_ai'))}">🤖</button>` : ''}
        <button class="action-icon-btn star-btn ${task.starred ? 'starred' : ''}" title="${task.starred ? 'Unstar task' : 'Star task'}">
          ${task.starred ? '★' : '☆'}
        </button>
        <button class="action-icon-btn edit-btn" title="${isVisitor ? 'View task details' : 'Edit task details'}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </button>
        ${!isVisitor ? `<button class="action-icon-btn delete-btn" title="Delete task">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        </button>` : ''}
      </div>
    `;

    // Render interactive subtask checklists & clickable links inside task notes
    const notesContainer = el.querySelector('.task-notes');
    if (notesContainer && task.notes) {
      renderInteractiveTaskNotes(notesContainer, task, isVisitor);
    }

    // Render attachment thumbnails & file chips
    const attRow = el.querySelector('.task-attachments-row');
    if (attRow && window.TaskerAttachments) {
      atts.forEach((att, idx) => {
        if (att.isImage) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'task-image-thumb';
          btn.title = `Preview ${att.name}`;
          if (att.thumbUrl || att.inlineData) {
            btn.innerHTML = `<img src="${att.thumbUrl || att.inlineData}" alt="${escapeHtml(att.name)}">`;
          } else {
            btn.innerHTML = window.TaskerAttachments.getFileIconSvg(att, 22);
          }
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.TaskerAttachments.openPreviewModal(atts, idx, task.folderId || null);
          });
          attRow.appendChild(btn);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'task-file-chip';
          btn.title = `Open ${att.name} (${window.TaskerAttachments.formatBytes(att.size)})`;
          btn.innerHTML = `${window.TaskerAttachments.getFileIconSvg(att, 14)}<span class="task-file-chip-name">${escapeHtml(att.name)}</span><span class="task-file-chip-size">${window.TaskerAttachments.formatBytes(att.size)}</span>`;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.TaskerAttachments.openPreviewModal(atts, idx, task.folderId || null);
          });
          attRow.appendChild(btn);
        }
      });
    }

    // Wire collapsible AI deliverable card & interactive steps
    const aiCard = el.querySelector('.task-ai-card');
    if (aiCard) {
      aiCard.querySelector('.task-ai-card-header').addEventListener('click', (e) => {
        if (e.target.closest('.task-ai-copy-btn')) return;
        e.stopPropagation();
        aiCard.classList.toggle('collapsed');
      });
      const copyBtn = aiCard.querySelector('.task-ai-copy-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(task.aiOutput || '').then(() => showToast('Copied AI deliverable!', 'success'));
          }
        });
      }
      const stepsWrap = aiCard.querySelector('.task-ai-steps');
      if (stepsWrap && Array.isArray(task.aiSteps)) {
        task.aiSteps.forEach((step, sIdx) => {
          const label = document.createElement('label');
          label.className = `task-ai-step ${step.done ? 'is-done' : ''}`;
          label.addEventListener('click', (e) => e.stopPropagation());
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = !!step.done;
          cb.addEventListener('change', () => {
            task.aiSteps[sIdx].done = cb.checked;
            label.classList.toggle('is-done', cb.checked);
            saveState();
          });
          const sp = document.createElement('span');
          sp.textContent = step.text || '';
          label.appendChild(cb);
          label.appendChild(sp);
          stepsWrap.appendChild(label);
        });
      }
    }

    // Event: Toggle completed checkbox
    el.querySelector('.task-checkbox').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleTaskCompletion(task.id);
    });

    // Event: Click title to edit
    el.querySelector('.task-title').addEventListener('click', () => {
      openTaskEditModal(task);
    });

    // Event: Quick Filter click on Folder badge
    const folderBadge = el.querySelector('.folder-badge');
    if (folderBadge) {
      folderBadge.addEventListener('click', (e) => {
        e.stopPropagation();
        state.activeView = { type: 'folder', id: task.folderId };
        renderAll();
        SoundFX.click();
      });
    }

    // Event: Quick Filter click on Category badge
    const catBadge = el.querySelector('.category-badge');
    if (catBadge) {
      catBadge.addEventListener('click', (e) => {
        e.stopPropagation();
        state.activeView = { type: 'category', id: task.categoryId };
        renderAll();
        SoundFX.click();
      });
    }

    // Event: Toggle Star
    el.querySelector('.star-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleTaskStar(task.id);
    });

    // Event: Edit Task
    el.querySelector('.edit-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openTaskEditModal(task);
    });

    // Event: Acknowledge member completion blue glow (Bug #8)
    const glowAckBtn = el.querySelector('.glow-ack-btn');
    if (glowAckBtn) {
      glowAckBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        task.memberCompleted = false;
        saveState(false, true);
        SoundFX.click();
        showToast('Blue glow dismissed.', 'info');
        renderAll();
      });
    }

    // Event: Run AI on task manually
    const aiRunBtn = el.querySelector('.ai-run-btn');
    if (aiRunBtn) {
      aiRunBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        runAiOnTask(task, true);
      });
    }

    // Event: Delete Task
    const delBtn = el.querySelector('.delete-btn');
    if (delBtn) {
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTask(task.id);
      });
    }

    return el;
  }

  // ==========================================
  // 9. TASK ACTIONS
  // ==========================================

  function addNewTaskFromMessage(messageText) {
    const pendingAtts = Array.isArray(state.entry.attachments) ? state.entry.attachments.slice() : [];
    const rawMsg = (messageText || '').trim();
    if (!rawMsg && !pendingAtts.length) return;

    const effectiveMsg = rawMsg || (pendingAtts[0].name || 'Attached file').replace(/\.[^.]+$/, '');
    const msgLines = effectiveMsg.split(/\r?\n/);
    const firstLineMsg = (msgLines[0] || '').trim() || effectiveMsg;
    const extraNotes = msgLines.slice(1).join('\n').trim();
    const parsed = parseConversationalMessage(firstLineMsg);

    if (!parsed.title) {
      showToast('Please type a task message', 'warning');
      return;
    }

    // Determine Folder:
    let targetFolderId = state.entry.folderId || null;
    if (parsed.folderName) {
      const lower = parsed.folderName.toLowerCase();
      if (lower === 'none' || lower === 'nofolder' || lower === 'general') {
        targetFolderId = null;
      } else {
        const existingFolder = state.folders.find(
          f => f.name.toLowerCase() === lower
        );
        if (existingFolder) {
          targetFolderId = existingFolder.id;
        } else {
          const newFolder = {
            id: 'folder-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
            name: parsed.folderName,
            desc: 'Created via smart message',
            color: PRESET_COLORS[state.folders.length % PRESET_COLORS.length],
            icon: '📁',
            createdAt: Date.now()
          };
          state.folders.push(newFolder);
          targetFolderId = newFolder.id;
          recordSystemHistoryEvent('folder_created', {
            folder: newFolder,
            dedupeKey: 'folder-created:' + newFolder.id
          });
          showToast(`Created new Project folder: "${parsed.folderName}"`, 'info');
        }
      }
    }

    // Block Visitors from creating tasks in collaborative folders
    if (targetFolderId) {
      const targetFolder = state.folders.find(f => f.id === targetFolderId);
      if (targetFolder && isUserVisitorForFolder(targetFolder)) {
        showToast('👁️ Visitors have view-only access. You cannot create tasks in this project.', 'warning');
        return;
      }
    }

    // Determine Category (prefer matching inside targetFolderId first — Bug #14)
    let targetCategoryId = state.entry.categoryId || null;
    if (parsed.categoryName) {
      const lower = parsed.categoryName.toLowerCase();
      if (lower === 'none' || lower === 'nocategory') {
        targetCategoryId = null;
      } else {
        const existingCat =
          (targetFolderId && state.categories.find(c => c.name.toLowerCase() === lower && c.folderId === targetFolderId)) ||
          state.categories.find(c => c.name.toLowerCase() === lower);
        if (existingCat) {
          targetCategoryId = existingCat.id;
        } else {
          const newCat = {
            id: 'cat-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
            name: parsed.categoryName,
            color: PRESET_COLORS[state.categories.length % PRESET_COLORS.length],
            icon: '🏷️',
            folderId: targetFolderId || null
          };
          state.categories.push(newCat);
          targetCategoryId = newCat.id;
          recordSystemHistoryEvent('category_created', {
            category: newCat,
            folder: targetFolderId ? state.folders.find(f => f && f.id === targetFolderId) : null,
            dedupeKey: 'cat-created:' + newCat.id
          });
          showToast(`Created new Category: "${parsed.categoryName}"`, 'info');
        }
      }
    }

    const targetPriority = parsed.priority || state.entry.priority || 'medium';
    const targetDueDate = parsed.dueDate || state.entry.dueDate || '';
    const targetFolderObj = targetFolderId ? state.folders.find(f => f.id === targetFolderId) : null;
    const creator = getCurrentUserIdentity(targetFolderObj);

    const newTask = {
      id: 'task-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      title: parsed.title,
      notes: extraNotes,
      folderId: targetFolderId || null,
      categoryId: targetCategoryId || null,
      priority: targetPriority,
      dueDate: targetDueDate,
      attachments: pendingAtts,
      completed: false,
      completedAt: null,
      createdBy: creator ? { name: creator.name, email: creator.email, role: creator.role } : null,
      starred: targetPriority === 'high',
      createdAt: Date.now()
    };

    state.tasks.unshift(newTask);
    recordHistoryEvent('added', newTask, newTask.createdBy, newTask.createdAt);
    saveState();

    // Push full attachment blobs to CloudSync subcollection asynchronously
    if (pendingAtts.length && window.TaskerAttachments && window.CloudSync && typeof window.CloudSync.saveAttachmentBlob === 'function') {
      pendingAtts.forEach(async (att) => {
        const blobUrl = await window.TaskerAttachments.getBlob(att.id);
        if (blobUrl) window.CloudSync.saveAttachmentBlob(att.id, blobUrl, targetFolderId || null);
      });
    }

    // Reset entry controls
    dom.taskMessageInput.value = '';
    dom.taskMessageInput.style.height = 'auto';
    state.entry.dueDate = '';
    state.entry.attachments = [];
    renderEntryAttachmentsPreview();
    renderEntryChips();

    SoundFX.add();
    showToast('Task added to your workspace!', 'success');
    renderAll();

    // Auto-execute task with AI if AI Interaction is enabled in Settings!
    if (isAiInteractiveEnabled() && (!targetFolderObj || !isFolderCollaborative(targetFolderObj) || targetFolderObj.aiEnabled)) {
      runAiOnTask(newTask, false);
    }
  }

  function toggleTaskCompletion(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    const folder = task.folderId ? state.folders.find(f => f.id === task.folderId) : null;
    if (folder && isFolderCollaborative(folder)) {
      const user = getCurrentUserIdentity(folder);
      if (user && (user.role === 'visitor' || user.role === 'viewer')) {
        showToast('👁️ Visitors have view-only access. Only Members and Hosts can complete tasks.', 'warning');
        return;
      }
    }

    task.completed = !task.completed;
    if (task.completed) {
      task.completedAt = Date.now();
      const folder = task.folderId ? state.folders.find(f => f.id === task.folderId) : null;
      const user = getCurrentUserIdentity(folder);
      const isMember = user && user.role === 'member';

      if (isMember) {
        task.completedBy = {
          email: user.email,
          name: user.name,
          role: 'member',
          at: Date.now()
        };
        task.memberCompleted = true; // Triggers the vivid blue glowing aura!
        SoundFX.complete();
        showToast(`🔵 Task completed by Member (${user.name})! Project and task are now glowing blue for the Host.`, 'info');
      } else {
        task.completedBy = {
          email: user ? user.email : 'host@taskerup.io',
          name: user ? user.name : 'Host (You)',
          role: 'host',
          at: Date.now()
        };
        task.memberCompleted = false;
        SoundFX.complete();
        showToast(`Completed: "${task.title.substring(0, 24)}..."`, 'success');
      }
      recordHistoryEvent('completed', task, task.completedBy, task.completedAt);
    } else {
      task.completedAt = null;
      task.completedBy = null;
      task.memberCompleted = false;
      removeCompletionHistoryForTask(task.id);
      SoundFX.uncomplete();
    }

    saveState(false, true);
    renderAll();
  }

  function toggleTaskStar(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    const folder = task.folderId ? state.folders.find(f => f && f.id === task.folderId) : null;
    if (folder && isUserVisitorForFolder(folder)) {
      showToast('👁️ Visitors have view-only access.', 'warning');
      return;
    }

    task.starred = !task.starred;
    saveState();
    if (task.starred) {
      SoundFX.playTone(880, 'triangle', 0.12, 0.08);
    } else {
      SoundFX.playTone(480, 'sine', 0.08, 0.04);
    }
    renderAll();
  }

  let lastDeletedTaskSnapshot = null;

  function finalizePendingDeleteCleanup() {
    if (!lastDeletedTaskSnapshot) return;
    const prev = lastDeletedTaskSnapshot;
    if (prev.cleanupTimer) clearTimeout(prev.cleanupTimer);
    if (prev.attachmentIds && prev.attachmentIds.length && window.TaskerAttachments) {
      window.TaskerAttachments.deleteMany(prev.attachmentIds);
    }
    lastDeletedTaskSnapshot = null;
  }

  function undoLastDeletedTask() {
    if (!lastDeletedTaskSnapshot) return false;
    const snap = lastDeletedTaskSnapshot;
    if (snap.cleanupTimer) clearTimeout(snap.cleanupTimer);
    lastDeletedTaskSnapshot = null;

    if (snap.folderId) {
      const folder = state.folders.find(f => f && f.id === snap.folderId);
      if (folder && Array.isArray(folder.deletedTaskIds)) {
        folder.deletedTaskIds = folder.deletedTaskIds.filter(id => id !== snap.task.id);
      }
    }

    if (!state.tasks.some(t => t && t.id === snap.task.id)) {
      const insertAt = Math.min(Math.max(0, snap.index), state.tasks.length);
      state.tasks.splice(insertAt, 0, snap.task);
    }

    saveState(false, true);
    SoundFX.add();
    showToast('↩ Task restored!', 'success');
    renderAll();
    return true;
  }

  function deleteTask(taskId) {
    const idx = state.tasks.findIndex(t => t.id === taskId);
    if (idx === -1) return;
    const task = state.tasks[idx];
    const folder = task.folderId ? state.folders.find(f => f && f.id === task.folderId) : null;
    if (folder && isUserVisitorForFolder(folder)) {
      showToast('👁️ Visitors have view-only access. You cannot delete tasks.', 'warning');
      return;
    }

    // Finalize any earlier pending attachment cleanup before replacing snapshot
    finalizePendingDeleteCleanup();

    const taskClone = JSON.parse(JSON.stringify(task));
    const attachmentIds = (Array.isArray(task.attachments) ? task.attachments : [])
      .map(a => a && a.id)
      .filter(Boolean);

    if (folder && isFolderCollaborative(folder)) {
      if (!Array.isArray(folder.deletedTaskIds)) folder.deletedTaskIds = [];
      if (!folder.deletedTaskIds.includes(task.id)) folder.deletedTaskIds.push(task.id);
    }

    state.tasks.splice(idx, 1);
    saveState(false, true);
    SoundFX.delete();

    const snap = {
      task: taskClone,
      index: idx,
      folderId: task.folderId || null,
      attachmentIds,
      cleanupTimer: null
    };
    snap.cleanupTimer = setTimeout(() => {
      if (lastDeletedTaskSnapshot === snap) {
        finalizePendingDeleteCleanup();
      }
    }, 7000);
    lastDeletedTaskSnapshot = snap;

    showToast(t('toast_task_deleted'), 'info', {
      actionLabel: '↩ Undo',
      duration: 7000,
      onAction: undoLastDeletedTask
    });
    renderAll();
  }

  // ==========================================
  // 10. CATEGORY MANAGEMENT MODAL & LOGIC
  // ==========================================

  function initCategoryModalUI() {
    // Render color swatches
    dom.categoryColorPicker.innerHTML = '';
    PRESET_COLORS.forEach(color => {
      const swatch = document.createElement('div');
      swatch.className = 'color-swatch';
      swatch.style.backgroundColor = color;
      swatch.dataset.color = color;
      swatch.addEventListener('click', () => {
        selectedModalColor = color;
        updateCategoryModalSwatches();
        updateCategoryPreview();
      });
      dom.categoryColorPicker.appendChild(swatch);
    });

    // Render preset icons
    dom.categoryIconPicker.innerHTML = '';
    PRESET_ICONS.forEach(icon => {
      const opt = document.createElement('div');
      opt.className = 'icon-option';
      opt.textContent = icon;
      opt.dataset.icon = icon;
      opt.addEventListener('click', () => {
        selectedModalIcon = icon;
        updateCategoryModalIcons();
        updateCategoryPreview();
      });
      dom.categoryIconPicker.appendChild(opt);
    });

    dom.categoryNameInput.addEventListener('input', updateCategoryPreview);
  }

  function updateCategoryModalSwatches() {
    dom.categoryColorPicker.querySelectorAll('.color-swatch').forEach(s => {
      if (s.dataset.color === selectedModalColor) {
        s.classList.add('selected');
      } else {
        s.classList.remove('selected');
      }
    });
  }

  function updateCategoryModalIcons() {
    dom.categoryIconPicker.querySelectorAll('.icon-option').forEach(opt => {
      if (opt.dataset.icon === selectedModalIcon) {
        opt.classList.add('selected');
      } else {
        opt.classList.remove('selected');
      }
    });
  }

  function updateCategoryPreview() {
    const name = dom.categoryNameInput.value.trim() || 'Preview Category';
    dom.categoryPreviewPill.style.backgroundColor = `${selectedModalColor}20`;
    dom.categoryPreviewPill.style.color = selectedModalColor;
    dom.categoryPreviewPill.style.borderColor = `${selectedModalColor}50`;
    dom.categoryPreviewPill.querySelector('.cat-pill-icon').textContent = selectedModalIcon;
    dom.categoryPreviewPill.querySelector('.cat-pill-name').textContent = name;
  }

  function openCategoryModal(existingCategory = null, presetFolderId = null) {
    SoundFX.modalOpen();
    initCategoryModalUI();

    // Populate Folder Select in Category Modal
    if (dom.categoryFolderSelect) {
      dom.categoryFolderSelect.innerHTML = '<option value="">None (No Folder / General)</option>';
      state.folders.forEach(f => {
        const opt = document.createElement('option');
        opt.value = f.id;
        opt.textContent = `${f.icon || '📁'} ${f.name}`;
        dom.categoryFolderSelect.appendChild(opt);
      });
    }

    if (existingCategory) {
      dom.categoryModalTitle.textContent = 'Edit Category';
      dom.editCategoryId.value = existingCategory.id;
      dom.categoryNameInput.value = existingCategory.name;
      selectedModalColor = existingCategory.color || PRESET_COLORS[0];
      selectedModalIcon = existingCategory.icon || '🏷️';
      if (dom.categoryFolderSelect) {
        dom.categoryFolderSelect.value = existingCategory.folderId || '';
      }
    } else {
      dom.categoryModalTitle.textContent = 'Create New Category';
      dom.editCategoryId.value = '';
      dom.categoryNameInput.value = '';
      selectedModalColor = PRESET_COLORS[state.categories.length % PRESET_COLORS.length];
      selectedModalIcon = '🏷️';
      if (dom.categoryFolderSelect) {
        dom.categoryFolderSelect.value = presetFolderId || state.entry.folderId || '';
      }
    }

    updateCategoryModalSwatches();
    updateCategoryModalIcons();
    updateCategoryPreview();

    dom.categoryModal.classList.add('open');
    dom.categoryNameInput.focus();
  }

  function closeCategoryModal() {
    SoundFX.modalClose();
    dom.categoryModal.classList.remove('open');
  }

  function saveCategory(e) {
    e.preventDefault();
    const name = dom.categoryNameInput.value.trim();
    if (!name) return;

    const editId = dom.editCategoryId.value;
    const selectedFolderId = dom.categoryFolderSelect ? (dom.categoryFolderSelect.value || null) : null;

    if (editId) {
      // Edit
      const cat = state.categories.find(c => c.id === editId);
      if (cat) {
        const prevFolderId = cat.folderId || null;
        const nextFolderId = selectedFolderId || null;
        const prevFolder = prevFolderId ? state.folders.find(f => f && f.id === prevFolderId) : null;
        const nextFolder = nextFolderId ? state.folders.find(f => f && f.id === nextFolderId) : null;

        cat.name = name;
        cat.color = selectedModalColor;
        cat.icon = selectedModalIcon;
        cat.folderId = nextFolderId;

        if (prevFolderId !== nextFolderId) {
          recordSystemHistoryEvent('category_moved', {
            category: cat,
            folder: nextFolder || prevFolder || null,
            fromFolder: prevFolder,
            toFolder: nextFolder
          });
        }
        showToast(`Category "${name}" updated`, 'success');
      }
    } else {
      // Create new
      const newCat = {
        id: 'cat-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name: name,
        color: selectedModalColor,
        icon: selectedModalIcon,
        folderId: selectedFolderId
      };
      state.categories.push(newCat);
      const parentFolder = selectedFolderId ? state.folders.find(f => f && f.id === selectedFolderId) : null;
      recordSystemHistoryEvent('category_created', {
        category: newCat,
        folder: parentFolder,
        dedupeKey: 'cat-created:' + newCat.id
      });
      state.entry.categoryId = newCat.id; // Switch quick-add chip to this new category
      if (selectedFolderId) {
        state.entry.folderId = selectedFolderId;
      }
      showToast(`Created category "${name}"`, 'success');
    }

    saveState();
    closeCategoryModal();
    SoundFX.add();
    renderAll();
  }

  function confirmDeleteCategory(cat) {
    const parentCheck = cat.folderId ? state.folders.find(f => f && f.id === cat.folderId) : null;
    if (parentCheck && isUserVisitorForFolder(parentCheck)) {
      showToast('👁️ Visitors have view-only access.', 'warning');
      return;
    }
    const count = state.tasks.filter(t => t.categoryId === cat.id).length;
    const msg = count > 0 
      ? `Are you sure you want to delete category "${cat.name}"? ${count} tasks using it will have no category.`
      : `Delete category "${cat.name}"?`;

    if (confirm(msg)) {
      const parentFolder = cat.folderId ? state.folders.find(f => f && f.id === cat.folderId) : null;
      if (parentFolder && isFolderCollaborative(parentFolder)) {
        if (!Array.isArray(parentFolder.deletedCategoryIds)) parentFolder.deletedCategoryIds = [];
        if (!parentFolder.deletedCategoryIds.includes(cat.id)) parentFolder.deletedCategoryIds.push(cat.id);
      }
      recordSystemHistoryEvent('category_removed', {
        category: cat,
        folder: parentFolder
      });
      state.categories = state.categories.filter(c => c.id !== cat.id);
      // Detach tasks rather than forcing a fallback
      state.tasks.forEach(t => {
        if (t.categoryId === cat.id) {
          t.categoryId = null;
        }
      });
      if (state.activeView.type === 'category' && state.activeView.id === cat.id) {
        state.activeView = { type: 'all', id: null };
      }
      if (state.entry.categoryId === cat.id) {
        state.entry.categoryId = '';
      }
      saveState();
      SoundFX.delete();
      showToast(`Deleted category "${cat.name}"`, 'info');
      renderAll();
    }
  }

  // ==========================================
  // 11. FOLDER (PROJECT) MANAGEMENT MODAL & LOGIC
  // ==========================================

  function initFolderModalUI() {
    dom.folderColorPicker.innerHTML = '';
    PRESET_COLORS.forEach(color => {
      const swatch = document.createElement('div');
      swatch.className = 'color-swatch';
      swatch.style.backgroundColor = color;
      swatch.dataset.color = color;
      swatch.addEventListener('click', () => {
        selectedModalColor = color;
        updateFolderModalSwatches();
      });
      dom.folderColorPicker.appendChild(swatch);
    });

    dom.folderIconPicker.innerHTML = '';
    PRESET_ICONS.forEach(icon => {
      const opt = document.createElement('div');
      opt.className = 'icon-option';
      opt.textContent = icon;
      opt.dataset.icon = icon;
      opt.addEventListener('click', () => {
        selectedModalIcon = icon;
        updateFolderModalIcons();
      });
      dom.folderIconPicker.appendChild(opt);
    });
  }

  function updateFolderModalSwatches() {
    dom.folderColorPicker.querySelectorAll('.color-swatch').forEach(s => {
      if (s.dataset.color === selectedModalColor) {
        s.classList.add('selected');
      } else {
        s.classList.remove('selected');
      }
    });
  }

  function updateFolderModalIcons() {
    dom.folderIconPicker.querySelectorAll('.icon-option').forEach(opt => {
      if (opt.dataset.icon === selectedModalIcon) {
        opt.classList.add('selected');
      } else {
        opt.classList.remove('selected');
      }
    });
  }

  function renderFolderModalCollab(folder) {
    if (!dom.folderCollabSection) return;
    if (!folder) {
      dom.folderCollabSection.style.display = 'none';
      return;
    }
    dom.folderCollabSection.style.display = 'block';
    ensureFolderCollaboration(folder);

    if (dom.folderMembersPreview) {
      dom.folderMembersPreview.innerHTML = '';
      folder.members.forEach(m => {
        const chip = document.createElement('div');
        chip.className = 'member-chip-pill';
        const r = m.role === 'viewer' ? 'visitor' : (m.role || 'member');
        const label = r === 'host' ? 'Host' : (r === 'visitor' ? 'Visitor' : 'Member');
        chip.innerHTML = `
          <span class="collab-avatar-circle" style="width:18px;height:18px;font-size:0.62rem;margin-left:0;background:${m.avatarColor || '#6366f1'}">${escapeHtml((m.name || '?').charAt(0).toUpperCase())}</span>
          <span>${escapeHtml(m.name)}</span>
          <span class="role-badge ${r}">${label}</span>
        `;
        dom.folderMembersPreview.appendChild(chip);
      });
      if (folder.aiEnabled) {
        const aiChip = document.createElement('div');
        aiChip.className = 'member-chip-pill';
        aiChip.innerHTML = `<span>🤖</span><span>${escapeHtml(getActiveAiLabel(folder))}</span><span class="role-badge ai">AI</span>`;
        dom.folderMembersPreview.appendChild(aiChip);
      }
    }

    if (dom.openInviteFromPropertiesBtn) {
      dom.openInviteFromPropertiesBtn.onclick = () => {
        closeFolderModal();
        openInviteModal(folder);
      };
    }
  }

  function openFolderModal(existingFolder = null) {
    SoundFX.modalOpen();
    initFolderModalUI();

    const isCollab = existingFolder ? isFolderCollaborative(existingFolder) : false;
    if (dom.folderIsCollabCheckbox) {
      dom.folderIsCollabCheckbox.checked = isCollab;
      dom.folderIsCollabCheckbox.onchange = (e) => {
        if (e.target.checked) {
          SoundFX.collabOn();
          selectedModalColor = COLLAB_PROJECT_COLOR;
          updateFolderModalSwatches();
          if (dom.folderCollabSection) dom.folderCollabSection.style.display = 'block';
          showToast('Special collaborative theme applied (#06b6d4 Electric Cyan)!', 'info');
        } else {
          SoundFX.collabOff();
          if (selectedModalColor === COLLAB_PROJECT_COLOR) {
            selectedModalColor = '#6366f1';
          }
          updateFolderModalSwatches();
          if (dom.folderCollabSection) dom.folderCollabSection.style.display = 'none';
          showToast('Collaboration turned off.', 'info');
        }
      };
    }

    if (existingFolder) {
      dom.folderModalTitle.textContent = 'Edit Project Folder';
      dom.editFolderId.value = existingFolder.id;
      dom.folderNameInput.value = existingFolder.name;
      dom.folderDescInput.value = existingFolder.desc || '';
      selectedModalColor = isCollab ? COLLAB_PROJECT_COLOR : (existingFolder.color || PRESET_COLORS[0]);
      selectedModalIcon = existingFolder.icon || '📁';
    } else {
      dom.folderModalTitle.textContent = 'Create New Project Folder';
      dom.editFolderId.value = '';
      dom.folderNameInput.value = '';
      dom.folderDescInput.value = '';
      selectedModalColor = PRESET_COLORS[(state.folders.length + 2) % PRESET_COLORS.length];
      selectedModalIcon = '📁';
    }

    updateFolderModalSwatches();
    updateFolderModalIcons();
    renderFolderModalCollab(existingFolder);

    dom.folderModal.classList.add('open');
    dom.folderNameInput.focus();
  }

  function closeFolderModal() {
    SoundFX.modalClose();
    dom.folderModal.classList.remove('open');
  }

  function saveFolder(e) {
    e.preventDefault();
    const name = dom.folderNameInput.value.trim();
    if (!name) return;

    const desc = dom.folderDescInput.value.trim();
    const editId = dom.editFolderId.value;

    const isCollab = dom.folderIsCollabCheckbox ? dom.folderIsCollabCheckbox.checked : false;
    let finalColor = selectedModalColor;
    if (isCollab) {
      finalColor = COLLAB_PROJECT_COLOR;
    } else if (finalColor === COLLAB_PROJECT_COLOR) {
      finalColor = '#6366f1';
    }

    if (editId) {
      // Edit
      const folder = state.folders.find(f => f.id === editId);
      if (folder) {
        const wasCollab = isFolderCollaborative(folder);
        folder.name = name;
        folder.desc = desc;
        folder.color = finalColor;
        folder.icon = selectedModalIcon;
        folder.isCollaborative = isCollab;
        if (isCollab) {
          ensureFolderCollaboration(folder);
        } else if (wasCollab) {
          // UNCHECKED COLLABORATION IN MODAL: KICK EVERYONE OUT!
          const ejectedMembers = (folder.members || []).filter(m => m && m.role !== 'host');
          const hostActor = getCurrentUserIdentity(folder);
          ejectedMembers.forEach(m => {
            recordSystemHistoryEvent('collaborator_left', {
              folder,
              memberName: m.name || m.email || 'Collaborator',
              memberEmail: m.email || null,
              memberRole: m.role || 'member',
              leaveReason: 'kicked',
              actor: hostActor
            });
          });
          folder.members = (folder.members || []).filter(m => m.role === 'host');
          folder.kickedEmails = [];
          if (window.CloudSync && typeof window.CloudSync.unshareCollaborativeProject === 'function') {
            window.CloudSync.unshareCollaborativeProject(folder.id, folder.name);
          }
          if (dom.projectChatWidget) {
        dom.projectChatWidget.style.display = 'none';
        dom.projectChatWidget.classList.remove('is-visible');
      }
          if (dom.chatWindow) dom.chatWindow.style.display = 'none';
          state.isChatOpen = false;
        }
        showToast(`Folder "${name}" updated`, 'success');
      }
    } else {
      // Create
      const newFolder = {
        id: 'folder-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name: name,
        desc: desc,
        color: finalColor,
        icon: selectedModalIcon,
        isCollaborative: isCollab,
        createdAt: Date.now()
      };
      if (isCollab) ensureFolderCollaboration(newFolder);
      unmarkFolderAsDeleted(newFolder.id);
      state.folders.push(newFolder);
      recordSystemHistoryEvent('folder_created', {
        folder: newFolder,
        dedupeKey: 'folder-created:' + newFolder.id
      });
      state.entry.folderId = newFolder.id; // Set current quick-add folder
      state.activeView = { type: 'folder', id: newFolder.id }; // Switch view to new project
      showToast(`Created project folder "${name}"`, 'success');
    }

    ensureCollabListeners();
    saveState(false, true);
    closeFolderModal();
    SoundFX.add();
    renderAll();
  }

  function confirmDeleteFolder(folder) {
    const isCollab = isFolderCollaborative(folder);
    const count = state.tasks.filter(t => t.folderId === folder.id).length;
    const catCount = state.categories.filter(c => c.folderId === folder.id).length;
    const msg = isCollab
      ? `Are you sure you want to delete collaborative project "${folder.name}"?\nAll members will be kicked out and lose access.`
      : `Are you sure you want to delete folder "${folder.name}"? ${count} tasks and ${catCount} categories in it will be unassigned.`;

    if (confirm(msg)) {
      const user = getCurrentUserIdentity(folder);
      const isLeavingJoined = !!(folder.isJoined && user && user.role !== 'host');

      if (isLeavingJoined) {
        recordSystemHistoryEvent('collaborator_left', {
          folder,
          memberName: user.name || user.email || 'Collaborator',
          memberEmail: user.email || null,
          memberRole: user.role || 'member',
          leaveReason: 'left',
          actor: user
        });
        const myCleanEmail = (user.email || '').toLowerCase().trim();
        if (Array.isArray(folder.members) && myCleanEmail) {
          folder.members = folder.members.filter(m => (m.email || '').toLowerCase().trim() !== myCleanEmail);
        }
        const leaveMsg = {
          id: 'msg-leave-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
          isSystem: true,
          text: `👋 ${user.name || user.email} left the project`,
          createdAt: Date.now()
        };
        if (!Array.isArray(folder.chat)) folder.chat = [];
        folder.chat.push(leaveMsg);
        if (window.CloudSync) {
          if (typeof window.CloudSync.syncCollaborativeProject === 'function') {
            const fTasks = state.tasks.filter(t => t && t.folderId === folder.id);
            const fCats = state.categories.filter(c => c && c.folderId === folder.id);
            window.CloudSync.syncCollaborativeProject(folder, fTasks, fCats);
          }
          if (typeof window.CloudSync.stopListeningToCollaborativeProject === 'function') {
            window.CloudSync.stopListeningToCollaborativeProject(folder.id);
          }
        }
        markFolderAsDeleted(folder.id);
      } else {
        recordSystemHistoryEvent('folder_removed', {
          folder
        });
        markFolderAsDeleted(folder.id);

        // Delete collaborative project owned by Host from cloud
        if (window.CloudSync && typeof window.CloudSync.deleteCollaborativeProject === 'function') {
          window.CloudSync.deleteCollaborativeProject(folder.id, folder.name);
        }
      }

      state.folders = state.folders.filter(f => f.id !== folder.id);
      // Detach child categories & tasks rather than deleting or forcing fallback
      state.categories.forEach(c => {
        if (c.folderId === folder.id) {
          c.folderId = null;
        }
      });
      state.tasks.forEach(t => {
        if (t.folderId === folder.id) {
          t.folderId = null;
        }
      });
      if (state.activeView.type === 'folder' && state.activeView.id === folder.id) {
        state.activeView = { type: 'all', id: null };
      }
      if (state.entry.folderId === folder.id) {
        state.entry.folderId = '';
      }
      if (state.isChatOpen && (!state.activeCollabFolderId || state.activeCollabFolderId === folder.id)) {
        state.isChatOpen = false;
        if (dom.chatWindow) dom.chatWindow.style.display = 'none';
        if (dom.projectChatWidget) {
          dom.projectChatWidget.style.display = 'none';
          dom.projectChatWidget.classList.remove('is-visible');
        }
      }

      saveState(false, true);
      SoundFX.delete();
      showToast(`Deleted folder "${folder.name}". All members have been removed.`, 'info');
      renderAll();
    }
  }

  // ==========================================
  // 12. TASK EDIT MODAL
  // ==========================================

  function openTaskEditModal(task) {
    SoundFX.modalOpen();
    dom.editTaskId.value = task.id;
    dom.editTaskTitleInput.value = task.title;
    dom.editTaskNotesInput.value = task.notes || '';

    // Populate Folder options (including None)
    dom.editTaskFolderSelect.innerHTML = '';
    const noneFolderOpt = document.createElement('option');
    noneFolderOpt.value = '';
    noneFolderOpt.textContent = '📁 None (No Folder)';
    if (!task.folderId) noneFolderOpt.selected = true;
    dom.editTaskFolderSelect.appendChild(noneFolderOpt);

    state.folders.forEach(f => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = `${f.icon} ${f.name}`;
      if (f.id === task.folderId) opt.selected = true;
      dom.editTaskFolderSelect.appendChild(opt);
    });

    // Populate Category options (including None)
    dom.editTaskCategorySelect.innerHTML = '';
    const noneCatOpt = document.createElement('option');
    noneCatOpt.value = '';
    noneCatOpt.textContent = '🏷️ None (No Category)';
    if (!task.categoryId) noneCatOpt.selected = true;
    dom.editTaskCategorySelect.appendChild(noneCatOpt);

    state.categories.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.icon} ${c.name}`;
      if (c.id === task.categoryId) opt.selected = true;
      dom.editTaskCategorySelect.appendChild(opt);
    });

    dom.editTaskPrioritySelect.value = task.priority || 'medium';
    dom.editTaskDueDateInput.value = task.dueDate || '';

    // Completed status and date
    if (dom.editTaskCompletedCheckbox) {
      dom.editTaskCompletedCheckbox.checked = !!task.completed;
      if (task.completed) {
        if (dom.editTaskCompletedDateGroup) dom.editTaskCompletedDateGroup.style.display = 'block';
        if (dom.editTaskCompletedDateInput) {
          dom.editTaskCompletedDateInput.value = formatForDateTimeLocal(task.completedAt || Date.now());
        }
      } else {
        if (dom.editTaskCompletedDateGroup) dom.editTaskCompletedDateGroup.style.display = 'none';
        if (dom.editTaskCompletedDateInput) dom.editTaskCompletedDateInput.value = '';
      }
    }

    editingTaskAttachments = Array.isArray(task.attachments) ? JSON.parse(JSON.stringify(task.attachments)) : [];
    removedEditAttachmentIds = [];
    const taskFolder = task.folderId ? state.folders.find(f => f && f.id === task.folderId) : null;
    const isVisitor = taskFolder ? isUserVisitorForFolder(taskFolder) : false;

    if (dom.editTaskTitleInput) dom.editTaskTitleInput.disabled = isVisitor;
    if (dom.editTaskNotesInput) dom.editTaskNotesInput.disabled = isVisitor;
    if (dom.editTaskFolderSelect) dom.editTaskFolderSelect.disabled = isVisitor;
    if (dom.editTaskCategorySelect) dom.editTaskCategorySelect.disabled = isVisitor;
    if (dom.editTaskPrioritySelect) dom.editTaskPrioritySelect.disabled = isVisitor;
    if (dom.editTaskDueDateInput) dom.editTaskDueDateInput.disabled = isVisitor;
    if (dom.editTaskCompletedCheckbox) dom.editTaskCompletedCheckbox.disabled = isVisitor;
    if (dom.editTaskAttachmentDropzone) dom.editTaskAttachmentDropzone.style.display = isVisitor ? 'none' : 'flex';
    const saveBtn = document.getElementById('saveTaskEditBtn');
    if (saveBtn) saveBtn.style.display = isVisitor ? 'none' : 'inline-flex';
    if (dom.deleteTaskFromEditBtn) dom.deleteTaskFromEditBtn.style.display = isVisitor ? 'none' : 'inline-flex';

    renderEditTaskAttachments();
    dom.taskEditModal.classList.add('open');
    if (!isVisitor) dom.editTaskTitleInput.focus();
  }

  function closeTaskEditModal() {
    SoundFX.modalClose();
    dom.taskEditModal.classList.remove('open');
  }

  function saveTaskEdit(e) {
    e.preventDefault();
    const taskId = dom.editTaskId.value;
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    const curFolder = task.folderId ? state.folders.find(f => f && f.id === task.folderId) : null;
    if (curFolder && isUserVisitorForFolder(curFolder)) {
      showToast('👁️ Visitors have view-only access.', 'warning');
      return;
    }

    const wasCompleted = !!task.completed;
    task.title = dom.editTaskTitleInput.value.trim();
    task.notes = dom.editTaskNotesInput.value.trim();
    task.folderId = dom.editTaskFolderSelect.value || null;
    task.categoryId = dom.editTaskCategorySelect.value || null;
    task.priority = dom.editTaskPrioritySelect.value;
    task.dueDate = dom.editTaskDueDateInput.value;

    if (dom.editTaskCompletedCheckbox) {
      task.completed = dom.editTaskCompletedCheckbox.checked;
      if (task.completed) {
        if (dom.editTaskCompletedDateInput && dom.editTaskCompletedDateInput.value) {
          task.completedAt = new Date(dom.editTaskCompletedDateInput.value).getTime();
        } else if (!task.completedAt) {
          task.completedAt = Date.now();
        }
        if (!wasCompleted || !task.completedBy) {
          const folder = task.folderId ? state.folders.find(f => f.id === task.folderId) : null;
          const user = getCurrentUserIdentity(folder);
          task.completedBy = {
            email: user ? user.email : 'host@taskerup.io',
            name: user ? user.name : 'Host (You)',
            role: user ? user.role : 'host',
            at: task.completedAt
          };
          task.memberCompleted = !!(user && user.role === 'member');
        }
      } else {
        task.completedAt = null;
        task.completedBy = null;
        task.memberCompleted = false;
      }
    }

    task.attachments = editingTaskAttachments.slice();
    if (window.TaskerAttachments && removedEditAttachmentIds.length) {
      window.TaskerAttachments.deleteMany(removedEditAttachmentIds);
      removedEditAttachmentIds = [];
    }
    if (task.attachments.length && window.TaskerAttachments && window.CloudSync && typeof window.CloudSync.saveAttachmentBlob === 'function') {
      task.attachments.forEach(async (att) => {
        const blobUrl = await window.TaskerAttachments.getBlob(att.id);
        if (blobUrl) window.CloudSync.saveAttachmentBlob(att.id, blobUrl, task.folderId || null);
      });
    }

    updateHistoryTaskMetadata(task);
    if (task.completed) {
      recordHistoryEvent('completed', task, task.completedBy, task.completedAt);
    } else if (wasCompleted && !task.completed) {
      removeCompletionHistoryForTask(task.id);
    }

    saveState();
    closeTaskEditModal();
    SoundFX.add();
    showToast('Task updated successfully', 'success');
    renderAll();
  }

  // ==========================================
  // 13. SPEECH-TO-TEXT (VOICE DICTATION)
  // ==========================================
  function setupVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      dom.voiceInputBtn.style.display = 'none';
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    let isListening = false;

    dom.voiceInputBtn.addEventListener('click', () => {
      if (isListening) {
        recognition.stop();
        return;
      }
      try {
        recognition.start();
        isListening = true;
        dom.voiceInputBtn.classList.add('listening');
        showToast('Listening... Speak your task now', 'info');
      } catch (err) {
        console.error('Speech recognition error', err);
      }
    });

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      dom.taskMessageInput.value = (dom.taskMessageInput.value + ' ' + transcript).trim();
      dom.taskMessageInput.focus();
      showToast(`Heard: "${transcript}"`, 'success');
    };

    recognition.onend = () => {
      isListening = false;
      dom.voiceInputBtn.classList.remove('listening');
    };

    recognition.onerror = () => {
      isListening = false;
      dom.voiceInputBtn.classList.remove('listening');
      showToast('Voice input stopped', 'warning');
    };
  }

  // ==========================================
  

  // ==========================================
  // PROJECT COLLABORATION & CHAT ENGINE
  // ==========================================

  function getCurrentUserIdentity(folder) {
    if (!folder) folder = getActiveFolder();
    const curUser = (window.CloudSync && window.CloudSync.getCurrentUser && window.CloudSync.getCurrentUser());
    const storedName = localStorage.getItem('tasker_user_name');
    const storedEmail = localStorage.getItem('tasker_user_email');
    const storedRole = localStorage.getItem('tasker_user_role');

    const email = (curUser && curUser.email) || storedEmail || (folder && folder.hostEmail) || 'user@taskerup.io';
    const name = storedName || (curUser && curUser.displayName) || (email.includes('@') ? email.split('@')[0] : email);

    let role = 'member';
    if (folder) {
      if (folder.hostEmail && folder.hostEmail.toLowerCase() === email.toLowerCase()) {
        role = 'host';
      } else {
        const mem = folder.members && folder.members.find(m => m.email && m.email.toLowerCase() === email.toLowerCase());
        const wEntry = folder.whitelist && folder.whitelist.find(w => w && w.email && w.email.toLowerCase() === email.toLowerCase());
        if (mem) {
          role = mem.role || 'member';
        } else if (wEntry) {
          role = wEntry.role || 'member';
        } else if (storedRole) {
          role = storedRole;
        }
      }
    } else {
      role = 'host';
    }
    if (role === 'viewer') role = 'visitor';

    return { name, email, role };
  }

  function serializeProjectPackage(folder) {
    if (!folder) return '';
    try {
      const childCategories = state.categories.filter(c => c && c.folderId === folder.id);
      const childTasks = state.tasks.filter(t => t && t.folderId === folder.id);

      const payload = {
        f: {
          id: folder.id,
          name: folder.name,
          desc: folder.desc || '',
          icon: folder.icon || '📁',
          color: COLLAB_PROJECT_COLOR,
          host: folder.hostEmail || 'host@taskerup.io',
          collab: true,
          whitelist: folder.whitelist || [],
          kicked: []
        },
        c: childCategories.map(c => ({
          id: c.id,
          name: c.name,
          color: c.color,
          icon: c.icon
        })),
        t: childTasks.map(t => ({
          id: t.id,
          title: t.title,
          notes: t.notes || '',
          catId: t.categoryId || null,
          priority: t.priority || 'normal',
          dueDate: t.dueDate || null,
          completed: !!t.completed,
          completedAt: t.completedAt || null,
          completedBy: t.completedBy || null,
          memberCompleted: !!t.memberCompleted,
          starred: !!t.starred
        })),
        chat: (folder.chat || []).slice(-15)
      };

      const json = JSON.stringify(payload);
      return btoa(encodeURIComponent(json));
    } catch (e) {
      console.error('Failed to serialize project package', e);
      return '';
    }
  }

  function deserializeProjectPackage(pkgStr) {
    if (!pkgStr) return null;
    try {
      // Fix potential '+' converted to ' ' by query parsers
      const normalized = pkgStr.replace(/ /g, '+');
      const json = decodeURIComponent(atob(normalized));
      const payload = JSON.parse(json);
      if (!payload || !payload.f) return null;
      return payload;
    } catch (e) {
      console.error('Failed to deserialize project package', e);
      return null;
    }
  }

  function generateProjectInviteLink(folder, role = 'member') {
    if (!folder) return window.location.href;
    let base = window.location.origin + window.location.pathname;
    if (window.location.protocol === 'file:' || !window.location.origin || window.location.origin === 'null') {
      base = window.location.href.split('?')[0].split('#')[0];
    }
    const params = new URLSearchParams();
    params.set('join', folder.id);

    // Sync to cloud Firestore if available so project and whitelist are live
    if (window.CloudSync && typeof window.CloudSync.syncCollaborativeProject === 'function') {
      const childTasks = state.tasks.filter(t => t && t.folderId === folder.id);
      const childCategories = state.categories.filter(c => c && c.folderId === folder.id);
      window.CloudSync.syncCollaborativeProject(folder, childTasks, childCategories);
    }

    return `${base}?${params.toString()}`;
  }

  function ensureFolderCollaboration(folder) {
    if (!folder) return;
    if (!folder.name) folder.name = 'Unnamed Folder';
    if (typeof folder.isCollaborative !== 'boolean') {
      folder.isCollaborative = false;
    }
    if (!Array.isArray(folder.kickedEmails)) folder.kickedEmails = [];
    if (!Array.isArray(folder.whitelist)) folder.whitelist = [];
    if (folder.isCollaborative) {
      if (!folder.color || folder.color === '#6366f1') {
        folder.color = COLLAB_PROJECT_COLOR;
      }
    } else if (folder.color === COLLAB_PROJECT_COLOR) {
      folder.color = '#6366f1';
    } else if (!folder.color) {
      folder.color = '#6366f1';
    }
    if (!folder.hostEmail) {
      const curUser = window.CloudSync && window.CloudSync.getCurrentUser && window.CloudSync.getCurrentUser();
      folder.hostEmail = (curUser && curUser.email) || 'host@taskerup.io';
    }
    const safeHostEmail = folder.hostEmail || 'host@taskerup.io';
    const localStoredHostName = !folder.isJoined ? (localStorage.getItem('tasker_user_name') || '').trim() : '';
    const hostName = localStoredHostName || (safeHostEmail.includes('@') ? safeHostEmail.split('@')[0] : safeHostEmail) || 'Host';

    if (!Array.isArray(folder.members)) {
      folder.members = [];
    }

    // Ensure Host is registered
    if (!folder.members.some(m => m.role === 'host')) {
      folder.members.unshift({
        id: 'mem-host-' + folder.id,
        email: safeHostEmail,
        name: hostName,
        role: 'host',
        joinedAt: folder.createdAt || Date.now() - 86400000,
        avatarColor: '#f59e0b'
      });
    }

    // Clean out fake demo members
    folder.members = folder.members.filter(m => m.email !== 'alex.dev@gmail.com');

    if (!Array.isArray(folder.chat)) {
      folder.chat = [];
    }
    folder.chat = folder.chat.filter(c => c.senderEmail !== 'alex.dev@gmail.com');
  }

  function toggleFolderCollaboration(folder) {
    if (!folder) return;
    const willBeCollab = !isFolderCollaborative(folder);
    folder.isCollaborative = willBeCollab;

    if (willBeCollab) {
      folder.color = COLLAB_PROJECT_COLOR;
      ensureFolderCollaboration(folder);
      ensureCollabListeners();
      SoundFX.collabOn();
      showToast(`👥 Collaboration enabled for "${folder.name}"!`, 'success');
    } else {
      if (folder.color === COLLAB_PROJECT_COLOR) {
        folder.color = '#6366f1';
      }
      if (dom.projectChatWidget) {
        dom.projectChatWidget.style.display = 'none';
        dom.projectChatWidget.classList.remove('is-visible');
      }
      if (dom.chatWindow) dom.chatWindow.style.display = 'none';
      state.isChatOpen = false;

      // UNCHECKED COLLABORATION: KICK EVERYONE OUT!
      const ejectedMembers = (folder.members || []).filter(m => m && m.role !== 'host');
      const hostActor = getCurrentUserIdentity(folder);
      ejectedMembers.forEach(m => {
        recordSystemHistoryEvent('collaborator_left', {
          folder,
          memberName: m.name || m.email || 'Collaborator',
          memberEmail: m.email || null,
          memberRole: m.role || 'member',
          leaveReason: 'kicked',
          actor: hostActor
        });
      });
      folder.members = (folder.members || []).filter(m => m.role === 'host');
      folder.kickedEmails = [];

      // Eject all members from cloud shared project
      if (window.CloudSync && typeof window.CloudSync.unshareCollaborativeProject === 'function') {
        window.CloudSync.unshareCollaborativeProject(folder.id, folder.name);
      }

      SoundFX.collabOff();
      showToast(`🔒 Collaboration turned off for "${folder.name}". All members have been removed.`, 'info');
    }

    saveState(false, true);
    renderAll();
  }

  function getActiveFolder() {
    if (state.activeView && state.activeView.type === 'folder' && state.activeView.id) {
      const folder = state.folders.find(f => f.id === state.activeView.id);
      if (folder) return folder;
    }
    if (state.activeCollabFolderId) {
      const folder = state.folders.find(f => f.id === state.activeCollabFolderId);
      if (folder) return folder;
    }
    if (state.entry && state.entry.folderId) {
      const folder = state.folders.find(f => f.id === state.entry.folderId);
      if (folder) return folder;
    }
    return state.folders[0] || null;
  }

  function openInviteModal(folder) {
    SoundFX.modalOpen();
    if (!folder) folder = getActiveFolder();
    if (!folder) return;

    // Automatically mark folder as collaborative & apply special color
    folder.isCollaborative = true;
    folder.color = COLLAB_PROJECT_COLOR;
    state.inviteModalFolderId = folder.id;
    state.activeCollabFolderId = folder.id;
    ensureFolderCollaboration(folder);
    ensureCollabListeners();
    saveState(false, true);
    renderAll();

    if (dom.inviteModalTitle) {
      dom.inviteModalTitle.textContent = `Project Collaborators: ${folder.name}`;
    }
    if (dom.inviteModalSubtitle) {
      dom.inviteModalSubtitle.textContent = `Invite members via email or shareable link to "${folder.name}"`;
    }

    renderInviteModalContent(folder);

    if (dom.inviteMemberModal) {
      dom.inviteMemberModal.classList.add('open');
    }
  }

  function closeInviteModal() {
    SoundFX.modalClose();
    state.inviteModalFolderId = null;
    if (dom.inviteMemberModal) {
      dom.inviteMemberModal.classList.remove('open');
    }
  }

  function renderInviteModalContent(folder) {
    if (!folder) return;
    ensureFolderCollaboration(folder);

    const user = getCurrentUserIdentity(folder);
    const isHostViewing = user.role === 'host';

    // Populate shareable invite link
    const inviteLink = generateProjectInviteLink(folder, 'member');
    if (dom.projectInviteLinkInput) {
      dom.projectInviteLinkInput.value = inviteLink;
    }

    if (dom.copyInviteLinkBtn) {
      dom.copyInviteLinkBtn.onclick = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(inviteLink).then(() => {
            showToast('📋 Project invite link copied to clipboard!', 'success');
          }).catch(() => {
            if (dom.projectInviteLinkInput) {
              dom.projectInviteLinkInput.select();
              document.execCommand('copy');
              showToast('📋 Project invite link copied!', 'success');
            }
          });
        } else if (dom.projectInviteLinkInput) {
          dom.projectInviteLinkInput.select();
          document.execCommand('copy');
          showToast('📋 Project invite link copied!', 'success');
        }
        SoundFX.click();
      };
    }

    // Host vs Member permission for whitelist form
    if (dom.whitelistEmailForm) {
      dom.whitelistEmailForm.style.display = isHostViewing ? 'flex' : 'none';
    }

    // Update Project AI Teammate card
    if (dom.inviteAiTeammateCard) {
      const curProvider = folder.aiProvider || (window.TaskerAI ? window.TaskerAI.getConfig().provider : 'gemini');
      if (dom.modalProjectAiProviderSelect) {
        dom.modalProjectAiProviderSelect.value = curProvider;
        dom.modalProjectAiProviderSelect.disabled = !isHostViewing;
      }
      if (dom.modalToggleProjectAiBtn) {
        dom.modalToggleProjectAiBtn.textContent = folder.aiEnabled ? 'Remove AI' : 'Add AI';
        dom.modalToggleProjectAiBtn.className = folder.aiEnabled ? 'danger-btn mcp-sm-btn' : 'primary-btn mcp-sm-btn';
        dom.modalToggleProjectAiBtn.style.display = isHostViewing ? 'inline-flex' : 'none';
        dom.modalToggleProjectAiBtn.onclick = () => {
          const chosen = dom.modalProjectAiProviderSelect ? dom.modalProjectAiProviderSelect.value : curProvider;
          toggleFolderAI(folder, chosen);
        };
      }
      if (dom.inviteAiStatusDesc) {
        dom.inviteAiStatusDesc.textContent = folder.aiEnabled
          ? `${getActiveAiLabel(folder)} is active in this project — it executes tasks and replies in chat.`
          : 'Add an AI teammate to automatically do tasks and chat with everyone in this project.';
      }
    }

    // Populate Whitelisted Access & Members List
    if (dom.projectMembersList) {
      dom.projectMembersList.innerHTML = '';

      const entries = [];
      const seenEmails = new Set();

      // 1. Host
      const safeHostEmail = (folder.hostEmail || 'host@taskerup.io').toLowerCase().trim();
      const hostMember = (folder.members || []).find(m => m.role === 'host') || {
        email: safeHostEmail,
        name: safeHostEmail.includes('@') ? safeHostEmail.split('@')[0] : 'Host',
        role: 'host'
      };
      entries.push({
        type: 'host',
        name: hostMember.name || 'Host',
        email: safeHostEmail,
        role: 'host',
        status: 'Host',
        isHost: true,
        avatarColor: '#f59e0b'
      });
      seenEmails.add(safeHostEmail);

      // 2. Active Joined Members
      (folder.members || []).forEach(member => {
        const memEmail = (member.email || '').toLowerCase().trim();
        if (member.role === 'host' || seenEmails.has(memEmail)) return;
        seenEmails.add(memEmail);
        const memRole = (member.role === 'visitor' || member.role === 'viewer') ? 'visitor' : 'member';
        entries.push({
          type: 'member',
          name: member.name || (memEmail ? memEmail.split('@')[0] : 'Member'),
          email: memEmail,
          role: memRole,
          status: 'Active',
          avatarColor: member.avatarColor || '#3b82f6',
          isHost: false
        });
      });

      // 3. Pending Whitelisted emails (not yet joined)
      (folder.whitelist || []).forEach(w => {
        const wEmail = (w && w.email ? w.email : '').toLowerCase().trim();
        if (!wEmail || seenEmails.has(wEmail)) return;
        seenEmails.add(wEmail);
        const wRole = (w.role === 'visitor' || w.role === 'viewer') ? 'visitor' : 'member';
        entries.push({
          type: 'whitelist_pending',
          name: wEmail,
          email: wEmail,
          role: wRole,
          status: 'Whitelisted',
          avatarColor: '#8b5cf6',
          isHost: false
        });
      });

      entries.forEach(item => {
        const row = document.createElement('div');
        row.className = 'member-row-item';

        const roleLabel = item.isHost ? 'Host' : (item.role === 'visitor' ? 'Visitor' : 'Member');
        const roleClass = item.isHost ? 'host' : item.role;
        const initial = (item.name || item.email || '?').charAt(0).toUpperCase();

        row.innerHTML = `
          <div class="member-profile-wrap">
            <div class="member-avatar-badge" style="background-color: ${item.avatarColor || '#3b82f6'};">
              ${initial}
            </div>
            <div class="member-details">
              <span class="member-name-text">
                ${escapeHtml(item.name)}
              </span>
            </div>
          </div>
          <div class="member-actions-wrap">
            ${item.isHost ? '' : `<span class="whitelist-status-pill ${item.status === 'Active' ? 'active' : 'pending'}">${item.status}</span>`}
            <span class="role-badge ${roleClass}">${roleLabel}</span>
            ${(!item.isHost && isHostViewing) ? `<button type="button" class="kick-member-btn" data-email="${escapeHtml(item.email)}">Remove</button>` : ''}
          </div>
        `;

        if (!item.isHost && isHostViewing) {
          const removeBtn = row.querySelector('.kick-member-btn');
          if (removeBtn) {
            removeBtn.addEventListener('click', () => {
              removeEmailFromWhitelist(folder, item.email);
            });
          }
        }

        dom.projectMembersList.appendChild(row);
      });

      if (dom.modalMembersCountBadge) {
        dom.modalMembersCountBadge.textContent = `${entries.length} ${entries.length === 1 ? 'Collaborator' : 'Collaborators'}`;
      }
    }
  }

  function addEmailToWhitelist(folder, email, role = 'member') {
    if (!folder) folder = getActiveFolder();
    if (!folder) return;
    ensureFolderCollaboration(folder);

    email = email.trim().toLowerCase();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    if (!Array.isArray(folder.whitelist)) folder.whitelist = [];

    const existing = folder.whitelist.find(w => w && w.email && w.email.toLowerCase() === email);
    if (existing) {
      if (existing.role !== role) {
        existing.role = role;
        const m = (folder.members || []).find(x => x.email && x.email.toLowerCase() === email);
        if (m) m.role = role;
        saveState(false, true);
        renderInviteModalContent(folder);
        renderAll();
        showToast(`Updated ${email} access to ${role === 'visitor' ? 'Visitor' : 'Member'}!`, 'info');
        return;
      }
      showToast(`${email} is already on the whitelist!`, 'info');
      return;
    }

    folder.whitelist.push({
      email: email,
      role: role,
      addedAt: Date.now()
    });

    if (Array.isArray(folder.kickedEmails)) {
      folder.kickedEmails = folder.kickedEmails.filter(e => (e || '').toLowerCase() !== email);
    }

    const user = getCurrentUserIdentity(folder);
    const sysMsg = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
      isSystem: true,
      text: `🛡️ ${user.name} whitelisted ${email} as a ${role === 'visitor' ? 'Visitor' : 'Member'}`,
      createdAt: Date.now()
    };
    if (!Array.isArray(folder.chat)) folder.chat = [];
    folder.chat.push(sysMsg);

    if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
      window.CloudSync.sendProjectChatMessage(folder.id, sysMsg);
    }

    saveState(false, true);
    SoundFX.complete();
    showToast(`✅ Added ${email} to whitelist as ${role === 'visitor' ? 'Visitor' : 'Member'}!`, 'success');

    renderInviteModalContent(folder);
    renderAll();

    if (dom.whitelistEmailInput) {
      dom.whitelistEmailInput.value = '';
      dom.whitelistEmailInput.focus();
    }
  }

  function removeEmailFromWhitelist(folder, email) {
    if (!folder) folder = getActiveFolder();
    if (!folder || !email) return;
    email = email.toLowerCase().trim();

    const confirmed = window.confirm(`Remove "${email}" from this project's whitelist?\nThey will lose access to the project.`);
    if (!confirmed) return;

    const existingMem = Array.isArray(folder.members)
      ? folder.members.find(m => (m.email || '').toLowerCase().trim() === email)
      : null;
    const existingWl = Array.isArray(folder.whitelist)
      ? folder.whitelist.find(w => (w.email || '').toLowerCase().trim() === email)
      : null;

    if (Array.isArray(folder.whitelist)) {
      folder.whitelist = folder.whitelist.filter(w => (w.email || '').toLowerCase().trim() !== email);
    }

    if (Array.isArray(folder.members)) {
      folder.members = folder.members.filter(m => (m.email || '').toLowerCase().trim() !== email);
    }

    const actingUser = getCurrentUserIdentity(folder);
    recordSystemHistoryEvent('collaborator_left', {
      folder,
      memberName: (existingMem && existingMem.name) ? existingMem.name : email,
      memberEmail: email,
      memberRole: (existingMem && existingMem.role) || (existingWl && existingWl.role) || 'member',
      leaveReason: 'kicked',
      actor: actingUser
    });

    if (!Array.isArray(folder.kickedEmails)) folder.kickedEmails = [];
    if (!folder.kickedEmails.includes(email)) {
      folder.kickedEmails.push(email);
    }

    const user = getCurrentUserIdentity(folder);
    const sysMsg = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
      isSystem: true,
      text: `🚫 ${email} was removed from the project whitelist by ${user.name}`,
      createdAt: Date.now()
    };
    if (!Array.isArray(folder.chat)) folder.chat = [];
    folder.chat.push(sysMsg);

    if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
      window.CloudSync.sendProjectChatMessage(folder.id, sysMsg);
    }

    saveState(false, true);
    SoundFX.delete();
    showToast(`🚫 Removed ${email} from project whitelist.`, 'info');

    renderInviteModalContent(folder);
    renderAll();
  }

  function inviteMemberToProject(folder, email, role = 'member') {
    addEmailToWhitelist(folder, email, role);
  }

  function kickMemberFromProject(folder, memberId) {
    if (!folder) return;
    ensureFolderCollaboration(folder);

    const mem = folder.members.find(m => m.id === memberId);
    if (!mem) return;
    if (mem.role === 'host') {
      showToast('The Host rank cannot be kicked from their own project.', 'error');
      return;
    }

    if (!Array.isArray(folder.kickedEmails)) folder.kickedEmails = [];
    if (!Array.isArray(folder.whitelist)) folder.whitelist = [];
    const memEmail = (mem.email || '').toLowerCase().trim();
    if (memEmail && !folder.kickedEmails.includes(memEmail)) {
      folder.kickedEmails.push(memEmail);
    }
    folder.whitelist = folder.whitelist.filter(w => (w.email || '').toLowerCase().trim() !== memEmail);

    folder.members = folder.members.filter(m => m.id !== memberId);

    // Add kicked message in project chat
    const kickedName = mem ? (mem.name || (mem.email ? mem.email.split('@')[0] : 'Member')) : 'Member';
    recordSystemHistoryEvent('collaborator_left', {
      folder,
      memberName: kickedName,
      memberEmail: memEmail || null,
      memberRole: mem.role || 'member',
      leaveReason: 'kicked',
      actor: getCurrentUserIdentity(folder)
    });
    folder.chat.push({
      id: 'msg-' + Date.now(),
      isSystem: true,
      text: `🚫 ${kickedName} was removed from this project by Host.`,
      createdAt: Date.now()
    });

    saveState();
    SoundFX.click();
    showToast(`Removed ${kickedName} from project ${folder.name}.`, 'info');

    // Force real-time Firestore push immediately
    if (window.CloudSync && typeof window.CloudSync.syncCollaborativeProject === 'function') {
      const fTasks = state.tasks.filter(t => t && t.folderId === folder.id);
      const fCats = state.categories.filter(c => c && c.folderId === folder.id);
      window.CloudSync.syncCollaborativeProject(folder, fTasks, fCats);
    }

    renderInviteModalContent(folder);
    renderAll();
  }

  // ==========================================
  // SMALL PROJECT CHAT CONTROLS
  // ==========================================

  function toggleProjectChat(forceOpen = null, folder = null) {
    const viewCollab = folder || getCurrentViewCollabFolder();
    const isPersonal = (!viewCollab || !isFolderCollaborative(viewCollab)) && isAiInteractiveEnabled();

    if (!isPersonal && (!viewCollab || !isFolderCollaborative(viewCollab))) {
      if (dom.projectChatWidget) {
        dom.projectChatWidget.style.display = 'none';
        dom.projectChatWidget.classList.remove('is-visible');
      }
      if (dom.chatWindow) dom.chatWindow.style.display = 'none';
      state.isChatOpen = false;
      document.body.classList.remove('has-chat-pill', 'has-chat-open');
      return;
    }

    const targetId = isPersonal ? '__personal_ai__' : viewCollab.id;
    if (!isPersonal) ensureFolderCollaboration(viewCollab);
    state.activeCollabFolderId = targetId;

    if (forceOpen !== null) {
      state.isChatOpen = !!forceOpen;
    } else {
      state.isChatOpen = !state.isChatOpen;
    }

    if (dom.projectChatWidget) {
      dom.projectChatWidget.style.display = 'flex';
      dom.projectChatWidget.classList.add('is-visible');
    }

    if (state.isChatOpen) {
      if (dom.chatWindow) dom.chatWindow.style.display = 'flex';
      if (dom.chatFloatingBtn) dom.chatFloatingBtn.style.display = 'none';
      if (dom.chatUnreadDot) dom.chatUnreadDot.style.display = 'none';
      if (!isPersonal) {
        markChatRead(viewCollab.id);
        renderProjectChat(viewCollab, true);
        renderTypingIndicator(viewCollab.id);
      } else {
        renderProjectChat('__personal_ai__', true);
        renderTypingIndicator('__personal_ai__');
      }
      setTimeout(() => {
        if (dom.chatMessageInput) dom.chatMessageInput.focus();
      }, 50);
    } else {
      if (dom.chatWindow) dom.chatWindow.style.display = 'none';
      if (dom.chatFloatingBtn) dom.chatFloatingBtn.style.display = 'inline-flex';
      broadcastCurrentTyping(false, targetId);
    }

    document.body.classList.toggle('has-chat-pill', !state.isChatOpen);
    document.body.classList.toggle('has-chat-open', state.isChatOpen);
    renderTopHeader();
  }

  function renderProjectChat(folder, forceScroll = false) {
    const isPersonal = folder === '__personal_ai__' || (!folder && state.activeCollabFolderId === '__personal_ai__');
    if (!isPersonal) {
      if (!folder) folder = getCurrentViewCollabFolder() || getActiveFolder();
      if (!folder) return;
      ensureFolderCollaboration(folder);
    }

    const user = getCurrentUserIdentity(isPersonal ? null : folder);
    const isVisitor = !isPersonal && isUserVisitorForFolder(folder);
    const rawMessagesList = isPersonal ? (state.personalAiChat || []) : (folder.chat || []);
    const messagesList = (window.TaskerAI && typeof window.TaskerAI.isMcpBridgeActive === 'function' && window.TaskerAI.isMcpBridgeActive())
      ? stripStaleAiHintMessages(rawMessagesList)
      : rawMessagesList;

    if (dom.chatProjectTitle) {
      dom.chatProjectTitle.textContent = isPersonal
        ? `🤖 ${getActiveAiLabel(null)}`
        : `${folder.name} Chat`;
    }
    if (dom.chatMembersOnline) {
      if (isPersonal) {
        dom.chatMembersOnline.textContent = 'Personal AI Assistant';
      } else {
        const aiSuffix = folder.aiEnabled ? ` + ${getActiveAiLabel(folder)}` : '';
        dom.chatMembersOnline.textContent = `${folder.members.length} members${aiSuffix}`;
      }
    }
    if (dom.newChatBtn) {
      dom.newChatBtn.style.display = isVisitor ? 'none' : 'inline-flex';
    }
    if (dom.chatUserIdentity) {
      dom.chatUserIdentity.textContent = isPersonal
        ? `👤 ${user.name}`
        : `👤 ${user.name} (${user.role.toUpperCase()})`;
    }
    if (dom.chatAiModeBtn) {
      if (!isPersonal && folder.aiEnabled) {
        dom.chatAiModeBtn.style.display = 'inline-flex';
        dom.chatAiModeBtn.textContent = folder.aiChatMode === 'mention'
          ? '🤖 AI: @ai Mention'
          : '🤖 AI: All Messages';
      } else {
        dom.chatAiModeBtn.style.display = 'none';
      }
    }

    // Render Messages (only auto-scroll if forceScroll or already near bottom — Bug #7)
    if (dom.chatMessages) {
      const wasNearBottom = dom.chatMessages.scrollHeight - dom.chatMessages.scrollTop - dom.chatMessages.clientHeight < 120;
      dom.chatMessages.innerHTML = '';

      if (messagesList.length === 0) {
        const emptyText = isPersonal
          ? `Ask ${getActiveAiLabel(null)} anything or say "Add a task to..."`
          : 'No messages yet. Say hello to project members!';
        dom.chatMessages.innerHTML = `<div class="chat-bubble system"><span class="chat-system-text">${escapeHtml(emptyText)}</span></div>`;
      } else {
        messagesList.forEach(msg => {
          const bubble = document.createElement('div');

          if (msg.isSystem) {
            bubble.className = 'chat-bubble system';
            bubble.innerHTML = `<span class="chat-system-text">${escapeHtml(msg.text)}</span>`;
          } else {
            const isAiMsg = !!(msg.isAi || msg.role === 'ai');
            const isMine = !isAiMsg && user.email.toLowerCase() === (msg.senderEmail || '').toLowerCase();
            bubble.className = `chat-bubble ${isMine ? 'mine' : (isAiMsg ? 'theirs ai-message' : 'theirs')}`;

            const roleNorm = isAiMsg ? 'ai' : ((msg.role === 'visitor' || msg.role === 'viewer') ? 'visitor' : (msg.role === 'host' ? 'host' : 'member'));
            const roleLabel = roleNorm === 'ai' ? 'AI' : (roleNorm === 'host' ? 'Host' : (roleNorm === 'visitor' ? 'Visitor' : 'Member'));
            const timeStr = msg.createdAt ? formatChatTime(msg.createdAt) : '';

            bubble.innerHTML = `
              <div class="chat-bubble-meta">
                <span class="chat-sender-name">${isAiMsg ? '🤖 ' : ''}${escapeHtml(msg.senderName || (msg.senderEmail ? msg.senderEmail.split('@')[0] : 'User'))}</span>
                <span class="chat-role-tag ${roleNorm}">${roleLabel}</span>
                <span class="chat-time">${timeStr}</span>
              </div>
              <div class="chat-bubble-content">${escapeHtml(msg.text)}</div>
            `;
          }

          dom.chatMessages.appendChild(bubble);
        });
      }

      if (forceScroll || wasNearBottom) {
        dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
        requestAnimationFrame(() => {
          if (dom.chatMessages) {
            dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
          }
        });
      }
    }
  }

  function formatChatTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    let hours = d.getHours();
    const mins = String(d.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${mins} ${ampm}`;
  }

  // ==========================================
  // REAL-TIME TYPING INDICATOR
  // ==========================================
  let typingThrottleTimer = null;
  let typingIdleTimer = null;

  function broadcastCurrentTyping(isTyping, folderIdOverride = null) {
    const targetId = folderIdOverride || (isTyping ? state.activeCollabFolderId : (lastTypingFolderId || state.activeCollabFolderId));
    if (!targetId || targetId === '__personal_ai__') return;
    const folder = state.folders.find(f => f && f.id === targetId);
    if (!folder || !isFolderCollaborative(folder)) return;
    const user = getCurrentUserIdentity(folder);
    if (isTyping) lastTypingFolderId = folder.id;
    else if (lastTypingFolderId === folder.id) lastTypingFolderId = null;
    if (window.CloudSync && typeof window.CloudSync.setTypingStatus === 'function') {
      window.CloudSync.setTypingStatus(folder.id, user, isTyping);
    }
  }

  function renderTypingIndicator(folderId) {
    if (!dom.chatTypingRow || !dom.chatTypingSender) return;
    if (!folderId) {
      const activeFolder = getActiveFolder();
      folderId = activeFolder ? activeFolder.id : null;
    }
    if (!state.isChatOpen || !folderId || (state.activeCollabFolderId && state.activeCollabFolderId !== folderId)) {
      dom.chatTypingRow.style.display = 'none';
      return;
    }

    const folder = state.folders.find(f => f.id === folderId);
    const curUser = getCurrentUserIdentity(folder);
    const curEmail = (curUser && curUser.email) ? curUser.email.toLowerCase() : '';
    const typingObj = (state.typingMap && state.typingMap[folderId]) || {};
    const now = Date.now();

    const activeTypingNames = [];
    Object.values(typingObj).forEach(entry => {
      if (!entry || !entry.email || !entry.name) return;
      if (entry.email.toLowerCase() === curEmail) return;
      if (now - (entry.timestamp || 0) < 4500) {
        activeTypingNames.push(entry.name);
      }
    });

    if (activeTypingNames.length === 0) {
      dom.chatTypingRow.style.display = 'none';
    } else {
      dom.chatTypingRow.style.display = 'flex';
      let label = '';
      if (activeTypingNames.length === 1) {
        label = `${activeTypingNames[0]} is typing`;
      } else if (activeTypingNames.length === 2) {
        label = `${activeTypingNames[0]} and ${activeTypingNames[1]} are typing`;
      } else {
        label = `${activeTypingNames[0]} and ${activeTypingNames.length - 1} others are typing`;
      }
      dom.chatTypingSender.textContent = label;

      if (dom.chatMessages) {
        const isNearBottom = dom.chatMessages.scrollHeight - dom.chatMessages.scrollTop - dom.chatMessages.clientHeight < 120;
        if (isNearBottom) {
          dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
        }
      }
    }
  }

  function startNewProjectChat(folder) {
    if (state.activeCollabFolderId === '__personal_ai__') {
      if (state.personalAiChat.length && !window.confirm('Start a new AI chat session? Previous messages will be cleared.')) return;
      state.personalAiChat = [];
      state.personalAiChatResetAt = Date.now();
      savePersonalAiChat();
      SoundFX.newChat();
      renderProjectChat('__personal_ai__', true);
      showToast('✨ Started a new AI chat session', 'info');
      return;
    }

    if (!folder) folder = getCurrentViewCollabFolder() || getActiveFolder();
    if (!folder) return;
    if (isUserVisitorForFolder(folder)) {
      showToast('👁️ Visitors cannot reset project chat.', 'warning');
      return;
    }
    ensureFolderCollaboration(folder);

    const hasMessages = Array.isArray(folder.chat) && folder.chat.length > 0;
    if (hasMessages) {
      const confirmed = window.confirm(`Start a new chat session for "${folder.name}"?\nPrevious chat messages will be cleared.`);
      if (!confirmed) return;
    }

    const resetAt = Date.now();
    const user = getCurrentUserIdentity(folder);
    const systemMsg = {
      id: 'msg-reset-' + resetAt + '-' + Math.random().toString(36).substr(2, 5),
      isSystem: true,
      isChatReset: true,
      text: `✨ ${user.name} started a new chat session`,
      createdAt: resetAt
    };
    folder.chatResetAt = resetAt;
    folder.chat = [systemMsg];
    markChatRead(folder.id);

    saveState(false, true);
    SoundFX.newChat();
    renderProjectChat(folder, true);
    renderTopHeader();

    if (dom.chatMessageInput) {
      dom.chatMessageInput.value = '';
      dom.chatMessageInput.focus();
    }

    showToast('✨ Started a new chat session', 'info');

    if (window.CloudSync && typeof window.CloudSync.resetProjectChat === 'function') {
      window.CloudSync.resetProjectChat(folder.id, systemMsg, resetAt);
    }
  }

  function sendChatMessage(folder, text) {
    const cleanText = (text || '').trim();
    if (!cleanText) return;

    const isPersonal = state.activeCollabFolderId === '__personal_ai__';
    if (isPersonal) {
      const user = getCurrentUserIdentity(null);
      const userMsg = {
        id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6),
        senderEmail: user.email,
        senderName: user.name,
        role: 'host',
        text: cleanText,
        createdAt: Date.now()
      };
      state.personalAiChat.push(userMsg);
      savePersonalAiChat();
      SoundFX.chatSend();
      renderProjectChat('__personal_ai__', true);
      if (dom.chatMessageInput) {
        dom.chatMessageInput.value = '';
        dom.chatMessageInput.focus();
      }
      handleAiChatInteraction('__personal_ai__', userMsg);
      return;
    }

    if (!folder) folder = getCurrentViewCollabFolder() || getActiveFolder();
    if (!folder) return;
    ensureFolderCollaboration(folder);

    const user = getCurrentUserIdentity(folder);
    const newMsg = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6),
      senderEmail: user.email,
      senderName: user.name,
      role: user.role,
      text: cleanText,
      createdAt: Date.now()
    };

    if (!Array.isArray(folder.chat)) folder.chat = [];
    folder.chat.push(newMsg);
    markChatRead(folder.id);
    saveState(false);
    SoundFX.chatSend();

    renderProjectChat(folder, true);
    renderTopHeader();

    if (dom.chatMessageInput) {
      dom.chatMessageInput.value = '';
      dom.chatMessageInput.focus();
    }

    clearTimeout(typingIdleTimer);
    if (typingThrottleTimer) {
      clearTimeout(typingThrottleTimer);
      typingThrottleTimer = null;
    }
    broadcastCurrentTyping(false, folder.id);

    if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
      window.CloudSync.sendProjectChatMessage(folder.id, newMsg, () => {
        const fTasks = state.tasks.filter(t => t && t.folderId === folder.id);
        const fCats = state.categories.filter(c => c && c.folderId === folder.id);
        return window.CloudSync.syncCollaborativeProject(folder, fTasks, fCats);
      });
    }

    // Let AI teammate respond if enabled in this project (direct key or MCP bridge)
    if (folder.aiEnabled && (isAiInteractiveEnabled() || (window.TaskerAI && typeof window.TaskerAI.isMcpBridgeActive === 'function' && window.TaskerAI.isMcpBridgeActive()))) {
      handleAiChatInteraction(folder, newMsg);
    }
  }

  async function checkUrlJoinInvitation() {
    const params = new URLSearchParams(window.location.search);
    const joinFolderId = params.get('join');
    if (!joinFolderId) return;

    function cleanUrlParams() {
      try {
        let cleanUrl = window.location.origin + window.location.pathname;
        if (window.location.protocol === 'file:' || !window.location.origin || window.location.origin === 'null') {
          cleanUrl = window.location.href.split('?')[0].split('#')[0];
        }
        window.history.replaceState({}, document.title, cleanUrl);
      } catch (e) {}
    }

    // 1. Resolve folder data & its whitelist from memory, cloud Firestore, or legacy package
    let folder = state.folders.find(f => f.id === joinFolderId);
    let cloudData = null;

    if (window.CloudSync && typeof window.CloudSync.getCollaborativeProject === 'function') {
      try {
        cloudData = await window.CloudSync.getCollaborativeProject(joinFolderId);
      } catch (err) {
        console.warn('Could not fetch collaborative project', err);
      }
    }

    const pkgStr = params.get('pkg');
    const projectPkg = deserializeProjectPackage(pkgStr);

    const folderName = (folder && folder.name)
      || (cloudData && cloudData.folder && cloudData.folder.name)
      || (projectPkg && projectPkg.f && projectPkg.f.name)
      || params.get('name')
      || 'Shared Project';

    const folderIcon = (folder && folder.icon)
      || (cloudData && cloudData.folder && cloudData.folder.icon)
      || (projectPkg && projectPkg.f && projectPkg.f.icon)
      || params.get('icon')
      || '📁';

    const hostEmail = (
      (folder && folder.hostEmail)
      || (cloudData && cloudData.folder && cloudData.folder.hostEmail)
      || (projectPkg && projectPkg.f && projectPkg.f.host)
      || params.get('host')
      || ''
    ).toLowerCase().trim();

    // Collect whitelist entries
    let whitelist = [];
    if (folder && Array.isArray(folder.whitelist) && folder.whitelist.length) {
      whitelist = folder.whitelist;
    } else if (cloudData && Array.isArray(cloudData.whitelist) && cloudData.whitelist.length) {
      whitelist = cloudData.whitelist;
    } else if (cloudData && cloudData.folder && Array.isArray(cloudData.folder.whitelist) && cloudData.folder.whitelist.length) {
      whitelist = cloudData.folder.whitelist;
    } else if (projectPkg && projectPkg.f && Array.isArray(projectPkg.f.whitelist) && projectPkg.f.whitelist.length) {
      whitelist = projectPkg.f.whitelist;
    }

    // Check whitelist status helper
    function checkWhitelist(email) {
      if (!email) return { allowed: false, reason: 'empty' };
      const clean = email.toLowerCase().trim();
      if (hostEmail && hostEmail === clean) {
        return { allowed: true, role: 'host', isHost: true };
      }
      if (!Array.isArray(whitelist)) return { allowed: false, reason: 'not_on_whitelist' };
      const match = whitelist.find(w => {
        const wEmail = (typeof w === 'string' ? w : (w && w.email ? w.email : '')).toLowerCase().trim();
        return wEmail === clean;
      });
      if (match) {
        const role = (typeof match === 'object' && (match.role === 'visitor' || match.role === 'viewer')) ? 'visitor' : 'member';
        return { allowed: true, role: role, isHost: false };
      }
      return { allowed: false, reason: 'not_on_whitelist' };
    }

    // 2. Identify Current User
    const curUser = (window.CloudSync && window.CloudSync.getCurrentUser && window.CloudSync.getCurrentUser());
    const storedEmail = ((curUser && curUser.email) || localStorage.getItem('tasker_user_email') || '').toLowerCase().trim();
    const storedName = (curUser && (curUser.displayName || (curUser.email && curUser.email.split('@')[0]))) || localStorage.getItem('tasker_user_name') || '';

    // Function to execute join once authorized
    function executeJoin(userEmail, userName, assignedRole) {
      unmarkFolderAsDeleted(joinFolderId);
      if (folder && Array.isArray(folder.kickedEmails)) {
        folder.kickedEmails = folder.kickedEmails.filter(e => (e || '').toLowerCase().trim() !== userEmail.toLowerCase().trim());
      }

      if (!folder) {
        folder = {
          id: joinFolderId,
          name: (cloudData && cloudData.folder && cloudData.folder.name) || (projectPkg && projectPkg.f && projectPkg.f.name) || folderName,
          icon: (cloudData && cloudData.folder && cloudData.folder.icon) || (projectPkg && projectPkg.f && projectPkg.f.icon) || folderIcon,
          color: COLLAB_PROJECT_COLOR,
          desc: (cloudData && cloudData.folder && cloudData.folder.desc) || (projectPkg && projectPkg.f && projectPkg.f.desc) || `Shared project invited by ${hostEmail || 'Host'}`,
          hostEmail: hostEmail || 'host@taskerup.io',
          isCollaborative: true,
          isJoined: true,
          whitelist: whitelist,
          kickedEmails: [],
          members: (cloudData && cloudData.folder && Array.isArray(cloudData.folder.members) && cloudData.folder.members.length) ? cloudData.folder.members : [
            {
              id: 'mem-host-' + joinFolderId,
              email: hostEmail || 'host@taskerup.io',
              name: hostEmail.includes('@') ? hostEmail.split('@')[0] : 'Host',
              role: 'host',
              joinedAt: Date.now() - 3600000,
              avatarColor: '#f59e0b'
            }
          ],
          chat: (cloudData && cloudData.folder && Array.isArray(cloudData.folder.chat) && cloudData.folder.chat.length) ? cloudData.folder.chat : (
            (projectPkg && projectPkg.chat && projectPkg.chat.length) ? projectPkg.chat : [
              {
                id: 'msg-' + Date.now(),
                isSystem: true,
                text: `📁 Project shared by ${hostEmail || 'Host'}`,
                createdAt: Date.now()
              }
            ]
          )
        };
        state.folders.unshift(folder);
      } else {
        state.folders = [folder, ...state.folders.filter(f => f.id !== folder.id)];
        folder.isCollaborative = true;
        folder.color = COLLAB_PROJECT_COLOR;
        if (whitelist.length && (!folder.whitelist || !folder.whitelist.length)) {
          folder.whitelist = whitelist;
        }
      }

      ensureFolderCollaboration(folder);

      // Import categories
      const incomingCats = (cloudData && Array.isArray(cloudData.categories)) ? cloudData.categories : ((projectPkg && Array.isArray(projectPkg.c)) ? projectPkg.c : []);
      incomingCats.forEach(cat => {
        const existingCat = state.categories.find(c => c.id === cat.id);
        if (!existingCat) {
          state.categories.push({
            id: cat.id,
            name: cat.name,
            color: cat.color || COLLAB_PROJECT_COLOR,
            icon: cat.icon || '🏷️',
            folderId: folder.id
          });
        } else {
          existingCat.folderId = folder.id;
        }
      });

      // Import tasks
      const incomingTasks = (cloudData && Array.isArray(cloudData.tasks)) ? cloudData.tasks : ((projectPkg && Array.isArray(projectPkg.t)) ? projectPkg.t : []);
      incomingTasks.forEach(t => {
        const existingTask = state.tasks.find(x => x.id === t.id);
        if (!existingTask) {
          state.tasks.push({
            id: t.id,
            title: t.title,
            notes: t.notes || '',
            folderId: folder.id,
            categoryId: t.categoryId || t.catId || null,
            priority: t.priority === 'normal' ? 'medium' : (t.priority || 'medium'),
            dueDate: t.dueDate || null,
            completed: !!t.completed,
            completedAt: t.completedAt || null,
            completedBy: t.completedBy || null,
            memberCompleted: !!t.memberCompleted,
            starred: !!t.starred,
            createdAt: t.createdAt || Date.now()
          });
        } else {
          existingTask.folderId = folder.id;
          existingTask.completed = !!t.completed;
          existingTask.completedAt = t.completedAt || existingTask.completedAt;
          existingTask.completedBy = t.completedBy || existingTask.completedBy;
          existingTask.memberCompleted = !!t.memberCompleted;
        }
      });
      syncHistoryFromTasks();

      // Register or update member in folder
      let memberObj = folder.members.find(m => m.email && m.email.toLowerCase() === userEmail.toLowerCase());
      const isNewMember = !memberObj;

      if (isNewMember) {
        memberObj = {
          id: 'mem-' + Date.now(),
          name: userName,
          email: userEmail,
          role: assignedRole,
          joinedAt: Date.now(),
          avatarColor: '#3b82f6'
        };
        folder.members.push(memberObj);

        recordSystemHistoryEvent('collaborator_joined', {
          folder,
          memberName: userName,
          memberEmail: userEmail,
          memberRole: assignedRole,
          actor: { name: userName, email: userEmail, role: assignedRole },
          timestamp: memberObj.joinedAt,
          dedupeKey: 'collab-join:' + folder.id + ':' + userEmail.toLowerCase().trim() + ':' + memberObj.joinedAt
        });

        // System join announcement
        const joinMsg = {
          id: 'msg-join-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
          isSystem: true,
          text: `🎉 ${userName} has joined the ${folder.name} project`,
          createdAt: Date.now()
        };
        folder.chat.push(joinMsg);

        if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
          window.CloudSync.sendProjectChatMessage(folder.id, joinMsg);
        }
      } else {
        memberObj.role = assignedRole;
        if (userName && userName !== 'Collaborator') memberObj.name = userName;
      }

      localStorage.setItem('tasker_user_name', userName);
      localStorage.setItem('tasker_user_email', userEmail);
      localStorage.setItem('tasker_user_role', assignedRole);

      folder.isCollaborative = true;
      folder.color = COLLAB_PROJECT_COLOR;

      // Switch active view to this folder immediately!
      state.activeView = { type: 'folder', id: folder.id };
      state.entry.folderId = folder.id;

      saveState(false, true);
      renderAll();

      if (window.CloudSync && typeof window.CloudSync.listenToCollaborativeProject === 'function') {
        window.CloudSync.listenToCollaborativeProject(folder.id, (incomingData) => {
          handleSharedProjectIncomingSync(folder.id, incomingData);
        });
      }

      if (window.CloudSync && typeof window.CloudSync.syncCollaborativeProject === 'function') {
        const childTasks = state.tasks.filter(t => t && t.folderId === folder.id);
        const childCategories = state.categories.filter(c => c && c.folderId === folder.id);
        window.CloudSync.syncCollaborativeProject(folder, childTasks, childCategories);
      }

      if (dom.acceptInviteModal) dom.acceptInviteModal.classList.remove('open');
      showToast(`🎉 Access verified! Welcome to "${folder.name}".`, 'success');
      SoundFX.complete();
      cleanUrlParams();
    }

    // 3. If storedEmail exists, test whitelist
    if (storedEmail) {
      const authCheck = checkWhitelist(storedEmail);
      if (authCheck.allowed) {
        executeJoin(storedEmail, storedName || storedEmail.split('@')[0], authCheck.role);
        return;
      } else {
        // Stored email is not whitelisted: IT WILL NOT WORK!
        SoundFX.error();
        showToast(`🚫 Access Denied: "${storedEmail}" is not on the whitelist for "${folderName}".`, 'error', 8000);

        // Open modal to show error and let them enter their whitelisted email
        if (dom.acceptInviteModal) {
          if (dom.acceptFolderName) dom.acceptFolderName.textContent = folderName;
          if (dom.acceptHostName) dom.acceptHostName.textContent = hostEmail ? `Host: ${hostEmail}` : 'Private Project';
          if (dom.acceptProjectIcon) dom.acceptProjectIcon.textContent = folderIcon;
          if (dom.acceptMemberEmailInput) dom.acceptMemberEmailInput.value = storedEmail;
          if (dom.acceptMemberNameInput) dom.acceptMemberNameInput.value = storedName;

          if (dom.acceptInviteErrorBox) {
            dom.acceptInviteErrorBox.style.display = 'block';
            dom.acceptInviteErrorBox.innerHTML = `<strong>🚫 Access Denied</strong>The email <code>${escapeHtml(storedEmail)}</code> is not on the whitelist for this project. If you were invited under a different email address, please enter it below.`;
          }

          dom.acceptInviteModal.classList.add('open');

          if (dom.confirmAcceptInviteBtn) {
            dom.confirmAcceptInviteBtn.onclick = () => {
              const enteredEmail = dom.acceptMemberEmailInput ? dom.acceptMemberEmailInput.value.trim().toLowerCase() : '';
              const enteredName = dom.acceptMemberNameInput ? dom.acceptMemberNameInput.value.trim() : '';

              if (!enteredEmail || !enteredEmail.includes('@')) {
                showToast('Please enter a valid email address.', 'error');
                return;
              }

              const check = checkWhitelist(enteredEmail);
              if (check.allowed) {
                if (dom.acceptInviteErrorBox) dom.acceptInviteErrorBox.style.display = 'none';
                executeJoin(enteredEmail, enteredName || enteredEmail.split('@')[0], check.role);
              } else {
                SoundFX.error();
                if (dom.acceptInviteErrorBox) {
                  dom.acceptInviteErrorBox.style.display = 'block';
                  dom.acceptInviteErrorBox.innerHTML = `<strong>🚫 Access Denied</strong><code>${escapeHtml(enteredEmail)}</code> is not on the whitelist for this project. Please ask the project host to whitelist your email.`;
                }
                showToast(`🚫 Access Denied: "${enteredEmail}" is not on the whitelist for this project.`, 'error');
              }
            };
          }

          if (dom.declineInviteBtn) {
            dom.declineInviteBtn.onclick = () => {
              dom.acceptInviteModal.classList.remove('open');
              cleanUrlParams();
            };
          }
        } else {
          cleanUrlParams();
        }
        return;
      }
    }

    // 4. Stored email is empty: prompt user to enter their whitelisted email
    if (dom.acceptInviteModal) {
      if (dom.acceptFolderName) dom.acceptFolderName.textContent = folderName;
      if (dom.acceptHostName) dom.acceptHostName.textContent = hostEmail ? `Host: ${hostEmail}` : 'Private Project';
      if (dom.acceptProjectIcon) dom.acceptProjectIcon.textContent = folderIcon;
      if (dom.acceptMemberEmailInput) {
        dom.acceptMemberEmailInput.value = '';
        dom.acceptMemberEmailInput.focus();
      }
      if (dom.acceptMemberNameInput) dom.acceptMemberNameInput.value = '';
      if (dom.acceptInviteErrorBox) {
        dom.acceptInviteErrorBox.style.display = 'none';
      }

      dom.acceptInviteModal.classList.add('open');

      if (dom.confirmAcceptInviteBtn) {
        dom.confirmAcceptInviteBtn.onclick = () => {
          const enteredEmail = dom.acceptMemberEmailInput ? dom.acceptMemberEmailInput.value.trim().toLowerCase() : '';
          const enteredName = dom.acceptMemberNameInput ? dom.acceptMemberNameInput.value.trim() : '';

          if (!enteredEmail || !enteredEmail.includes('@')) {
            showToast('Please enter a valid email address.', 'error');
            return;
          }

          const check = checkWhitelist(enteredEmail);
          if (check.allowed) {
            if (dom.acceptInviteErrorBox) dom.acceptInviteErrorBox.style.display = 'none';
            executeJoin(enteredEmail, enteredName || enteredEmail.split('@')[0], check.role);
          } else {
            SoundFX.error();
            if (dom.acceptInviteErrorBox) {
              dom.acceptInviteErrorBox.style.display = 'block';
              dom.acceptInviteErrorBox.innerHTML = `<strong>🚫 Access Denied</strong><code>${escapeHtml(enteredEmail)}</code> is not on the whitelist for this project. Please ask the project host to whitelist your email.`;
            }
            showToast(`🚫 Access Denied: "${enteredEmail}" is not on the whitelist for this project.`, 'error');
          }
        };
      }

      if (dom.declineInviteBtn) {
        dom.declineInviteBtn.onclick = () => {
          dom.acceptInviteModal.classList.remove('open');
          cleanUrlParams();
        };
      }
    }
  }

  function revokeKickedFolderAccess(folderId, fallbackName = 'Collaborative Project') {
    if (!folderId) return;

    // Stop listening to this collaborative project
    if (window.CloudSync && typeof window.CloudSync.stopListeningToCollaborativeProject === 'function') {
      window.CloudSync.stopListeningToCollaborativeProject(folderId);
    }

    // Check if user currently had this folder open or selected
    const wasViewingFolder = state.activeView && state.activeView.type === 'folder' && state.activeView.id === folderId;
    if (wasViewingFolder) {
      state.activeView = { type: 'all', id: null };
    }
    if (state.entry && state.entry.folderId === folderId) {
      state.entry.folderId = '';
    }

    // Close project chat if it belonged to this project
    if (state.isChatOpen && (!state.activeCollabFolderId || state.activeCollabFolderId === folderId)) {
      state.isChatOpen = false;
      if (dom.chatWindow) dom.chatWindow.style.display = 'none';
      if (dom.projectChatWidget) {
        dom.projectChatWidget.style.display = 'none';
        dom.projectChatWidget.classList.remove('is-visible');
      }
    }

    // Completely remove the folder, its tasks, and its categories from local state
    const targetFolder = state.folders.find(f => f.id === folderId);
    const folderName = targetFolder ? targetFolder.name : fallbackName;
    if (targetFolder) {
      const me = getCurrentUserIdentity(targetFolder);
      recordSystemHistoryEvent('collaborator_left', {
        folder: targetFolder,
        memberName: (me && me.name) || 'Collaborator',
        memberEmail: (me && me.email) || null,
        memberRole: (me && me.role) || 'member',
        leaveReason: 'kicked',
        actor: null
      });
    }

    state.folders = state.folders.filter(f => f.id !== folderId);
    state.tasks = state.tasks.filter(t => t && t.folderId !== folderId);
    state.categories = state.categories.filter(c => c && c.folderId !== folderId);

    // Mark as deleted locally so background sync doesn't resurrect it
    markFolderAsDeleted(folderId);

    saveState(true);
    renderAll();
  }

  function handleSharedProjectIncomingSync(folderId, cloudData) {
    if (!cloudData || !folderId || !cloudData.folder) return;

    // 1. If user explicitly deleted this folder locally, NEVER recreate or resurrect it!
    if (isFolderDeleted(folderId)) {
      if (window.CloudSync && typeof window.CloudSync.stopListeningToCollaborativeProject === 'function') {
        window.CloudSync.stopListeningToCollaborativeProject(folderId);
      }
      return;
    }

    const curUser = (window.CloudSync && window.CloudSync.getCurrentUser && window.CloudSync.getCurrentUser());
    const myEmail = ((curUser && curUser.email) || localStorage.getItem('tasker_user_email') || '').toLowerCase().trim();
    const hostEmail = (cloudData.folder.hostEmail || '').toLowerCase().trim();
    const isMeHost = (myEmail && hostEmail && myEmail === hostEmail) || (!cloudData.folder.hostEmail);

    let localFolder = state.folders.find(f => f.id === folderId);

    // 2. If user explicitly turned off collaboration on this folder locally: DO NOT RE-ENABLE COLLABORATION!
    if (localFolder && localFolder.isCollaborative === false) {
      return;
    }

    // 3. If folder does NOT exist locally and current user is host: DO NOT resurrect deleted host folders!
    if (!localFolder && isMeHost) {
      return;
    }

    // Check if current user was kicked out of this collaborative folder
    const kickedEmails = [
      ...(Array.isArray(cloudData.kickedEmails) ? cloudData.kickedEmails : []),
      ...(Array.isArray(cloudData.folder.kickedEmails) ? cloudData.folder.kickedEmails : [])
    ].map(e => (e || '').toLowerCase().trim());

    const folderMembers = (Array.isArray(cloudData.folder.members) ? cloudData.folder.members : []);
    const memberEmails = (Array.isArray(cloudData.memberEmails) ? cloudData.memberEmails : []).map(e => (e || '').toLowerCase().trim());
    const whitelist = [
      ...(Array.isArray(cloudData.whitelist) ? cloudData.whitelist : []),
      ...(Array.isArray(cloudData.folder && cloudData.folder.whitelist) ? cloudData.folder.whitelist : [])
    ];
    const whitelistEntry = whitelist.find(w => w && w.email && w.email.toLowerCase().trim() === myEmail);
    const isWhitelisted = !!whitelistEntry;
    const isStillMember = folderMembers.some(m => m.email && m.email.toLowerCase().trim() === myEmail) || 
                          memberEmails.includes(myEmail) || 
                          isWhitelisted;

    // If project was deleted or collaboration was disabled by Host: kick all members out immediately
    const isCloudUnshared = (cloudData.isDeleted || (cloudData.folder && cloudData.folder.isDeleted) || cloudData.isClosed || (cloudData.folder && cloudData.folder.isClosed) || cloudData.isCollaborative === false || (cloudData.folder && cloudData.folder.isCollaborative === false));

    if (isCloudUnshared) {
      if (isMeHost) {
        // Host turned off collaboration: ensure local folder is strictly non-collaborative
        let hostFolder = state.folders.find(f => f.id === folderId);
        if (hostFolder) {
          hostFolder.isCollaborative = false;
          if (hostFolder.color === COLLAB_PROJECT_COLOR) hostFolder.color = '#6366f1';
          hostFolder.members = (hostFolder.members || []).filter(m => m.role === 'host');
          hostFolder.kickedEmails = [];
        }
        if (dom.projectChatWidget) {
          dom.projectChatWidget.style.display = 'none';
          dom.projectChatWidget.classList.remove('is-visible');
        }
        if (dom.chatWindow) dom.chatWindow.style.display = 'none';
        state.isChatOpen = false;
        saveState(true);
        renderAll();
        return;
      } else {
        if (localFolder) {
          revokeKickedFolderAccess(folderId, (cloudData.folder && cloudData.folder.name) || 'Shared Project');
        }
        return;
      }
    }

    // If project in cloud is dead or not collaborative, do NOT resurrect anything
    if (!localFolder && isCloudUnshared) {
      return;
    }

    const isMemberNow = folderMembers.some(m => m.email && m.email.toLowerCase().trim() === myEmail) || isWhitelisted;
    const isKicked = !isMeHost && myEmail && kickedEmails.includes(myEmail) && !isMemberNow;

    if (isKicked) {
      if (localFolder) {
        revokeKickedFolderAccess(folderId, (cloudData.folder && cloudData.folder.name) || 'Shared Project');
      }
      return;
    }

    const isCollabInCloud = (cloudData.isCollaborative !== false) && (!cloudData.folder || cloudData.folder.isCollaborative !== false);

    let folder = state.folders.find(f => f.id === folderId);
    const prevChatCount = (folder && Array.isArray(folder.chat)) ? folder.chat.length : 0;
    const isNew = !folder;

    if (isNew) {
      const myRole = whitelistEntry ? (whitelistEntry.role === 'visitor' ? 'visitor' : 'member') : 'member';
      const myName = (curUser && curUser.displayName) || localStorage.getItem('tasker_user_name') || (myEmail ? myEmail.split('@')[0] : 'Collaborator');

      folder = {
        id: folderId,
        name: cloudData.folder.name || 'Shared Project',
        desc: cloudData.folder.desc || '',
        icon: cloudData.folder.icon || '📁',
        color: isCollabInCloud ? COLLAB_PROJECT_COLOR : (cloudData.folder.color || '#6366f1'),
        hostEmail: cloudData.folder.hostEmail || 'host@taskerup.io',
        isCollaborative: isCollabInCloud,
        isJoined: true,
        members: cloudData.folder.members || [],
        whitelist: cloudData.folder.whitelist || cloudData.whitelist || [],
        chat: cloudData.folder.chat || []
      };

      // If user is whitelisted, add them to members automatically if not present
      if (myEmail && !folder.members.some(m => m.email && m.email.toLowerCase().trim() === myEmail)) {
        const joinedTs = Date.now();
        folder.members.push({
          id: 'mem-' + joinedTs,
          name: myName,
          email: myEmail,
          role: myRole,
          joinedAt: joinedTs
        });
        recordSystemHistoryEvent('collaborator_joined', {
          folder,
          memberName: myName,
          memberEmail: myEmail,
          memberRole: myRole,
          actor: { name: myName, email: myEmail, role: myRole },
          timestamp: joinedTs,
          dedupeKey: 'collab-join:' + folder.id + ':' + myEmail + ':' + joinedTs
        });

        // Chat notification: [name] has joined the [name of project] project
        const joinMsg = {
          id: 'msg-join-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
          isSystem: true,
          text: `🎉 ${myName} has joined the ${folder.name} project as a ${myRole === 'visitor' ? 'Visitor' : 'Member'}`,
          createdAt: Date.now()
        };
        folder.chat.push(joinMsg);
        if (window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
          window.CloudSync.sendProjectChatMessage(folderId, joinMsg);
        }
      }

      state.folders.unshift(folder);
      showToast(`📁 Access granted to "${folder.name}" as a ${myRole === 'visitor' ? 'Visitor' : 'Member'}!`, 'info');
    } else {
      folder.isCollaborative = isCollabInCloud;
      if (isCollabInCloud) {
        folder.color = COLLAB_PROJECT_COLOR;
      } else if (folder.color === COLLAB_PROJECT_COLOR) {
        folder.color = '#6366f1';
      }
      if (cloudData.folder.name) folder.name = cloudData.folder.name;
      if (cloudData.folder.desc !== undefined) folder.desc = cloudData.folder.desc;
      if (cloudData.folder.icon) folder.icon = cloudData.folder.icon;
      if (Array.isArray(cloudData.folder.members)) {
        const prevMemberEmails = new Set(
          (folder.members || [])
            .filter(m => m && m.email)
            .map(m => m.email.toLowerCase().trim())
        );
        const incomingWhitelistSet = new Set(
          whitelist
            .map(w => (typeof w === 'string' ? w : (w && w.email ? w.email : '')).toLowerCase().trim())
            .filter(Boolean)
        );
        const remoteMemMap = new Map();
        cloudData.folder.members.forEach(m => {
          if (!m || !m.email) return;
          const em = m.email.toLowerCase().trim();
          remoteMemMap.set(em, m);
          if (m.role !== 'host' && !prevMemberEmails.has(em)) {
            recordSystemHistoryEvent('collaborator_joined', {
              folder,
              memberName: m.name || em,
              memberEmail: em,
              memberRole: m.role || 'member',
              actor: { name: m.name || em, email: em, role: m.role || 'member' },
              timestamp: m.joinedAt || Date.now(),
              dedupeKey: 'collab-join:' + folder.id + ':' + em + ':' + (m.joinedAt || '1')
            });
          }
        });
        (folder.members || []).forEach(m => {
          if (!m || !m.email) return;
          const em = m.email.toLowerCase().trim();
          if (!remoteMemMap.has(em)) {
            if (m.role === 'host' || (em === myEmail && isMemberNow)) {
              remoteMemMap.set(em, m);
            } else if (cloudData.folder.members.length > 0) {
              const wasKicked = kickedEmails.includes(em) || !incomingWhitelistSet.has(em);
              recordSystemHistoryEvent('collaborator_left', {
                folder,
                memberName: m.name || em,
                memberEmail: em,
                memberRole: m.role || 'member',
                leaveReason: wasKicked ? 'kicked' : 'left',
                actor: null
              });
            }
          }
        });
        folder.members = Array.from(remoteMemMap.values());
      }
      if (cloudData.folder.whitelist) folder.whitelist = cloudData.folder.whitelist;
      else if (cloudData.whitelist) folder.whitelist = cloudData.whitelist;

      // Sync role if user is on whitelist
      if (whitelistEntry && myEmail) {
        const mem = folder.members && folder.members.find(m => m.email && m.email.toLowerCase().trim() === myEmail);
        if (mem && mem.role !== whitelistEntry.role) {
          mem.role = whitelistEntry.role;
          localStorage.setItem('tasker_user_role', whitelistEntry.role);
        }
      }
    }

    if (cloudData.folder && cloudData.folder.name) {
      folder.name = cloudData.folder.name;
    }

    // Sync project AI teammate metadata
    if (cloudData.folder.aiEnabled !== undefined) folder.aiEnabled = !!cloudData.folder.aiEnabled;
    if (cloudData.folder.aiProvider) folder.aiProvider = cloudData.folder.aiProvider;
    if (cloudData.folder.aiName) folder.aiName = cloudData.folder.aiName;
    if (cloudData.folder.aiChatMode) folder.aiChatMode = cloudData.folder.aiChatMode;

    // Track remote reset timestamp and deleted task/category tombstones
    const remoteResetAt = Math.max(Number(cloudData.chatResetAt) || 0, Number(cloudData.folder && cloudData.folder.chatResetAt) || 0);
    if (remoteResetAt > (folder.chatResetAt || 0)) {
      folder.chatResetAt = remoteResetAt;
    }

    const remoteDeletedTasks = new Set([
      ...(Array.isArray(folder.deletedTaskIds) ? folder.deletedTaskIds : []),
      ...(Array.isArray(cloudData.deletedTaskIds) ? cloudData.deletedTaskIds : []),
      ...(Array.isArray(cloudData.folder && cloudData.folder.deletedTaskIds) ? cloudData.folder.deletedTaskIds : [])
    ]);
    folder.deletedTaskIds = Array.from(remoteDeletedTasks).slice(-200);

    const remoteDeletedCats = new Set([
      ...(Array.isArray(folder.deletedCategoryIds) ? folder.deletedCategoryIds : []),
      ...(Array.isArray(cloudData.deletedCategoryIds) ? cloudData.deletedCategoryIds : []),
      ...(Array.isArray(cloudData.folder && cloudData.folder.deletedCategoryIds) ? cloudData.folder.deletedCategoryIds : [])
    ]);
    folder.deletedCategoryIds = Array.from(remoteDeletedCats).slice(-100);

    // Merge incoming chat messages respecting reset timestamps (Bug #4)
    if (cloudData.folder && Array.isArray(cloudData.folder.chat)) {
      const prevIds = new Set((Array.isArray(folder.chat) ? folder.chat : []).map(m => m && m.id).filter(Boolean));
      folder.chat = mergeChatMessages(folder.chat, cloudData.folder.chat, folder.chatResetAt || 0);
      var newArrivedMsgs = folder.chat.filter(m => m && m.id && !prevIds.has(m.id));
    } else {
      var newArrivedMsgs = [];
    }

    // Update real-time typing indicators
    if (cloudData.typing && typeof cloudData.typing === 'object') {
      state.typingMap = state.typingMap || {};
      state.typingMap[folderId] = Object.assign(
        state.typingMap[folderId] && state.typingMap[folderId].__ai__ ? { __ai__: state.typingMap[folderId].__ai__ } : {},
        cloudData.typing
      );
      renderTypingIndicator(folderId);
    } else if (state.typingMap && state.typingMap[folderId]) {
      const aiTyping = state.typingMap[folderId].__ai__;
      state.typingMap[folderId] = aiTyping ? { __ai__: aiTyping } : {};
      renderTypingIndicator(folderId);
    }

    // Remove deleted tasks & sync ALL task fields (Bug #9)
    if (remoteDeletedTasks.size) {
      state.tasks = state.tasks.filter(t => !(t && t.folderId === folderId && remoteDeletedTasks.has(t.id)));
    }
    if (Array.isArray(cloudData.tasks)) {
      cloudData.tasks.forEach(remoteTask => {
        if (!remoteTask || !remoteTask.id || remoteDeletedTasks.has(remoteTask.id)) return;
        const normPrio = remoteTask.priority === 'normal' ? 'medium' : (remoteTask.priority || 'medium');
        const localTask = state.tasks.find(t => t.id === remoteTask.id);
        if (localTask) {
          const wasCompleted = !!localTask.completed;
          localTask.title = remoteTask.title;
          localTask.notes = remoteTask.notes || '';
          localTask.priority = normPrio;
          localTask.dueDate = remoteTask.dueDate || '';
          localTask.categoryId = remoteTask.categoryId || null;
          localTask.starred = !!remoteTask.starred;
          localTask.completed = !!remoteTask.completed;
          localTask.completedAt = remoteTask.completedAt || null;
          localTask.completedBy = remoteTask.completedBy || null;
          localTask.createdBy = remoteTask.createdBy || localTask.createdBy;
          localTask.memberCompleted = !!remoteTask.memberCompleted;
          if (Array.isArray(remoteTask.attachments)) localTask.attachments = remoteTask.attachments;
          if (remoteTask.aiStatus) localTask.aiStatus = remoteTask.aiStatus;
          if (remoteTask.aiProvider) localTask.aiProvider = remoteTask.aiProvider;
          if (remoteTask.aiSummary) localTask.aiSummary = remoteTask.aiSummary;
          if (remoteTask.aiOutput !== undefined) localTask.aiOutput = remoteTask.aiOutput;
          if (Array.isArray(remoteTask.aiSteps)) localTask.aiSteps = remoteTask.aiSteps;
          if (wasCompleted && !localTask.completed) {
            removeCompletionHistoryForTask(localTask.id);
          }
        } else {
          state.tasks.push(Object.assign({}, remoteTask, { priority: normPrio }));
        }
      });
      syncHistoryFromTasks();
    }

    // Remove deleted categories & sync new/moved ones (Bug #9)
    if (remoteDeletedCats.size) {
      state.categories = state.categories.filter(c => !(c && c.folderId === folderId && remoteDeletedCats.has(c.id)));
    }
    if (Array.isArray(cloudData.categories)) {
      cloudData.categories.forEach(remoteCat => {
        if (!remoteCat || !remoteCat.id || remoteDeletedCats.has(remoteCat.id)) return;
        const localCat = state.categories.find(c => c.id === remoteCat.id);
        if (!localCat) {
          state.categories.push(remoteCat);
          if (!isNew) {
            recordSystemHistoryEvent('category_created', {
              category: remoteCat,
              folder,
              dedupeKey: 'cat-created:' + remoteCat.id
            });
          }
        } else if ((localCat.folderId || null) !== (remoteCat.folderId || null)) {
          const prevF = localCat.folderId ? state.folders.find(f => f && f.id === localCat.folderId) : null;
          const nextF = remoteCat.folderId ? state.folders.find(f => f && f.id === remoteCat.folderId) : null;
          localCat.folderId = remoteCat.folderId || null;
          recordSystemHistoryEvent('category_moved', {
            category: localCat,
            folder: nextF || prevF || folder,
            fromFolder: prevF,
            toFolder: nextF
          });
        }
      });
    }

    saveState(true);

    // LIVE CHAT UPDATE & REAL-TIME AUDIO NOTIFICATION (Bug #7)
    const userIdentity = getCurrentUserIdentity(folder);
    const hasNewOtherMsg = newArrivedMsgs.some(m =>
      m && !m.isSystem &&
      (m.senderEmail || '').toLowerCase() !== (userIdentity.email || '').toLowerCase()
    );

    if (state.isChatOpen && state.activeCollabFolderId === folderId) {
      markChatRead(folderId);
      renderProjectChat(folder, false);
      renderTypingIndicator(folderId);
      if (hasNewOtherMsg) SoundFX.chatReceive();
    } else if (hasNewOtherMsg) {
      SoundFX.chatReceive();
    }

    renderAll();
  }

  // ==========================================
  // 14. SETTINGS & PREFERENCES MODAL
  // ==========================================
  function openSettingsModal() {
    SoundFX.modalOpen();
    if (dom.settingsUserNameInput) {
      const curUser = (window.CloudSync && window.CloudSync.getCurrentUser && window.CloudSync.getCurrentUser());
      const currentName = localStorage.getItem('tasker_user_name') || (curUser && curUser.displayName) || '';
      dom.settingsUserNameInput.value = currentName;
    }
    if (dom.settingsLanguageSelect) {
      dom.settingsLanguageSelect.value = state.language || 'en';
    }
    if (dom.settingsSoundToggle) {
      dom.settingsSoundToggle.checked = !!state.soundEnabled;
    }
    if (dom.settingsSoundStatusLabel) {
      dom.settingsSoundStatusLabel.textContent = state.soundEnabled ? t('sound_enabled') : t('sound_muted');
    }
    if (dom.settingsSoundIcon) {
      dom.settingsSoundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
    }
    updateSettingsHistoryStatus();
    syncAiSettingsUI();
    if (dom.settingsModal) {
      dom.settingsModal.classList.add('open');
    }
  }

  function saveUserNameFromSettings(silent = false) {
    if (!dom.settingsUserNameInput) return;
    const newName = dom.settingsUserNameInput.value.trim();
    if (!newName) {
      if (!silent) showToast('Please enter a display name.', 'error');
      return;
    }

    const prevName = localStorage.getItem('tasker_user_name');
    if (prevName === newName && silent) return;

    localStorage.setItem('tasker_user_name', newName);

    // Update current user identity across loaded folders
    const curUser = (window.CloudSync && window.CloudSync.getCurrentUser && window.CloudSync.getCurrentUser());
    const userEmail = (curUser && curUser.email) || localStorage.getItem('tasker_user_email') || '';

    state.folders.forEach(f => {
      if (f && Array.isArray(f.members)) {
        let changed = false;
        f.members.forEach(m => {
          const isMyEmail = userEmail && m.email && m.email.toLowerCase() === userEmail.toLowerCase();
          const isLocalOwnedHost = !f.isJoined && m.role === 'host';
          if (isMyEmail || isLocalOwnedHost) {
            m.name = newName;
            changed = true;
          }
        });
        if (changed && isFolderCollaborative(f) && window.CloudSync && typeof window.CloudSync.syncCollaborativeProject === 'function') {
          const fTasks = state.tasks.filter(t => t && t.folderId === f.id);
          const fCats = state.categories.filter(c => c && c.folderId === f.id);
          window.CloudSync.syncCollaborativeProject(f, fTasks, fCats);
        }
      }
    });

    saveState();
    if (!silent) {
      SoundFX.add();
      showToast(`Display name updated to "${newName}"!`, 'success');
    }

    if (state.isChatOpen) {
      renderProjectChat();
    }
    renderTopHeader();
    renderFoldersList();
  }

  function closeSettingsModal() {
    saveUserNameFromSettings(true);
    SoundFX.modalClose();
    if (dom.settingsModal) {
      dom.settingsModal.classList.remove('open');
    }
  }

  function changeLanguage(langCode) {
    if (!TRANSLATIONS[langCode]) return;
    state.language = langCode;
    localStorage.setItem(LANG_KEY, langCode);
    applyTranslations();
    renderAll();
    showToast(t('toast_lang_changed'), 'info');
  }

  // BACKUP, IMPORT, EXPORT (including hydrated attachment blobs; API keys are NEVER exported)
  async function exportData() {
    const hydratedTasks = window.TaskerAttachments
      ? await window.TaskerAttachments.hydrateTasksForExport(state.tasks)
      : state.tasks;
    const payload = {
      version: 3,
      exportDate: new Date().toISOString(),
      folders: state.folders,
      categories: state.categories,
      tasks: hydratedTasks,
      history: state.history,
      historyClearedAt: state.historyClearedAt || 0
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tasker-up-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Workspace backup downloaded!', 'success');
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed.folders && parsed.categories && parsed.tasks) {
          state.folders = parsed.folders;
          state.categories = parsed.categories;
          state.tasks = window.TaskerAttachments
            ? await window.TaskerAttachments.ingestImportedTasks(parsed.tasks)
            : parsed.tasks;
          if (typeof parsed.historyClearedAt === 'number') {
            state.historyClearedAt = parsed.historyClearedAt;
          }
          if (Array.isArray(parsed.history)) {
            state.history = parsed.history;
          }
          syncHistoryFromTasks();
          saveState();
          if (dom.settingsModal) dom.settingsModal.classList.remove('open');
          showToast('Workspace imported successfully!', 'success');
          renderAll();
        } else {
          showToast('Invalid backup file structure', 'error');
        }
      } catch (err) {
        showToast('Error parsing JSON backup file', 'error');
      }
    };
    reader.readAsText(file);
  }

  function addSampleTasks() {
    // Ensure default folders and categories exist so sample tasks have valid associations
    DEFAULT_FOLDERS.forEach(df => {
      if (!state.folders.some(f => f.id === df.id)) {
        state.folders.push(JSON.parse(JSON.stringify(df)));
      }
    });

    DEFAULT_CATEGORIES.forEach(dc => {
      if (!state.categories.some(c => c.id === dc.id)) {
        state.categories.push(JSON.parse(JSON.stringify(dc)));
      }
    });

    // Create fresh copies of DEFAULT_TASKS with unique IDs and relative due dates
    const now = Date.now();
    const newSampleTasks = DEFAULT_TASKS.map((t, idx) => {
      const copy = JSON.parse(JSON.stringify(t));
      copy.id = `task-sample-${now}-${idx}-${Math.random().toString(36).substr(2, 4)}`;
      copy.createdAt = now - (idx * 3600000);
      copy.completed = false;
      copy.completedAt = null;
      return copy;
    });

    // Append sample tasks without wiping existing user tasks
    state.tasks.push(...newSampleTasks);
    newSampleTasks.forEach(sampleTask => {
      recordHistoryEvent('added', sampleTask, null, sampleTask.createdAt);
    });

    SoundFX.add();
    saveState();
    if (dom.settingsModal) dom.settingsModal.classList.remove('open');
    showToast(`Added ${newSampleTasks.length} sample tasks to your workspace!`, 'success');
    renderAll();
  }

  const resetToSampleData = addSampleTasks;

  // ==========================================
  // 15. DROPDOWNS & POPOVERS MANAGEMENT
  // ==========================================
  function closeAllDropdowns() {
    if (dom.entryFolderDropdown) dom.entryFolderDropdown.classList.remove('open');
    if (dom.entryCategoryDropdown) dom.entryCategoryDropdown.classList.remove('open');
    if (dom.entryPriorityDropdown) dom.entryPriorityDropdown.classList.remove('open');
    document.querySelectorAll('.meta-dropdown-wrap').forEach(w => w.classList.remove('is-open'));
  }

  function closeMobileSidebar() {
    dom.sidebar.classList.remove('open');
  }

  // ==========================================
  // 16. EVENT LISTENERS SETUP
  // ==========================================
  function bindEventListeners() {
    if (dom.mobileMenuBtn) {
      dom.mobileMenuBtn.addEventListener('click', () => {
        dom.sidebar.classList.toggle('open');
      });
    }
    if (dom.sidebarCloseBtn) {
      dom.sidebarCloseBtn.addEventListener('click', closeMobileSidebar);
    }
    if (dom.mobileStatsBtn) {
      dom.mobileStatsBtn.addEventListener('click', () => {
        const total = state.tasks.length;
        const done = state.tasks.filter(t => t.completed).length;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);
        showToast(`⚡ Progress: ${done}/${total} tasks done (${pct}%)`, 'info');
        const pill = document.getElementById('productivityScorePill');
        if (pill && pill.scrollIntoView) pill.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    // System views buttons
    dom.systemViewsList.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeView = { type: btn.dataset.view, id: null };
        renderAll();
        SoundFX.folderSwitch();
        closeMobileSidebar();
      });
    });

    // Quick-entry input auto-resize & keyboard submit
    dom.taskMessageInput.addEventListener('input', () => {
      dom.taskMessageInput.style.height = 'auto';
      dom.taskMessageInput.style.height = Math.min(dom.taskMessageInput.scrollHeight, 120) + 'px';
    });

    dom.taskMessageInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addNewTaskFromMessage(dom.taskMessageInput.value);
      }
    });

    dom.quickEntryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addNewTaskFromMessage(dom.taskMessageInput.value);
    });

    // Dropdown toggles
    dom.entryFolderBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dom.entryFolderDropdown.classList.contains('open');
      closeAllDropdowns();
      if (!isOpen) {
        dom.entryFolderDropdown.classList.add('open');
        const wrap = dom.entryFolderBtn.closest('.meta-dropdown-wrap');
        if (wrap) wrap.classList.add('is-open');
      }
    });

    dom.entryCategoryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dom.entryCategoryDropdown.classList.contains('open');
      closeAllDropdowns();
      if (!isOpen) {
        dom.entryCategoryDropdown.classList.add('open');
        const wrap = dom.entryCategoryBtn.closest('.meta-dropdown-wrap');
        if (wrap) wrap.classList.add('is-open');
      }
    });

    dom.entryPriorityBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dom.entryPriorityDropdown.classList.contains('open');
      closeAllDropdowns();
      if (!isOpen) {
        dom.entryPriorityDropdown.classList.add('open');
        const wrap = dom.entryPriorityBtn.closest('.meta-dropdown-wrap');
        if (wrap) wrap.classList.add('is-open');
      }
    });

    // Priority dropdown selection items
    dom.entryPriorityDropdown.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        state.entry.priority = item.dataset.priority;
        renderEntryChips();
        closeAllDropdowns();
        SoundFX.click();
      });
    });

    // PC / Desktop calendar trigger on due date chip
    if (dom.entryDueDateBtn) {
      dom.entryDueDateBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeAllDropdowns();
        if (dom.entryDueDateInput) {
          if (typeof dom.entryDueDateInput.showPicker === 'function') {
            try {
              dom.entryDueDateInput.showPicker();
              return;
            } catch (err) {
              console.debug('showPicker fallback:', err);
            }
          }
          dom.entryDueDateInput.focus();
        }
      });
    }

    // Due date picker change & input events
    const handleDueDateChange = () => {
      state.entry.dueDate = dom.entryDueDateInput.value;
      renderEntryChips();
    };
    dom.entryDueDateInput.addEventListener('change', handleDueDateChange);
    dom.entryDueDateInput.addEventListener('input', handleDueDateChange);

    // Clear Due Date Button in Quick Add
    if (dom.clearEntryDueDateBtn) {
      dom.clearEntryDueDateBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        state.entry.dueDate = '';
        dom.entryDueDateInput.value = '';
        renderEntryChips();
        SoundFX.click();
      });
    }

    // Toggle completed checkbox in edit task modal
    if (dom.editTaskCompletedCheckbox) {
      dom.editTaskCompletedCheckbox.addEventListener('change', () => {
        if (dom.editTaskCompletedCheckbox.checked) {
          if (dom.editTaskCompletedDateGroup) dom.editTaskCompletedDateGroup.style.display = 'block';
          if (dom.editTaskCompletedDateInput && !dom.editTaskCompletedDateInput.value) {
            dom.editTaskCompletedDateInput.value = formatForDateTimeLocal(Date.now());
          }
        } else {
          if (dom.editTaskCompletedDateGroup) dom.editTaskCompletedDateGroup.style.display = 'none';
        }
      });
    }

    // Quick New Category shortcut in meta bar
    dom.quickAddCatShortcutBtn.addEventListener('click', () => {
      openCategoryModal();
    });

    // New Folder / Category modal open buttons
    dom.openNewFolderModalBtn.addEventListener('click', () => openFolderModal());
    dom.openNewCategoryModalBtn.addEventListener('click', () => openCategoryModal(null, state.entry.folderId || null));

    // Category modal events
    dom.closeCategoryModalBtn.addEventListener('click', closeCategoryModal);
    dom.cancelCategoryModalBtn.addEventListener('click', closeCategoryModal);
    dom.categoryForm.addEventListener('submit', saveCategory);

    // Folder modal events
    dom.closeFolderModalBtn.addEventListener('click', closeFolderModal);
    dom.cancelFolderModalBtn.addEventListener('click', closeFolderModal);
    dom.folderForm.addEventListener('submit', saveFolder);

    // Task edit modal events
    dom.closeTaskEditModalBtn.addEventListener('click', closeTaskEditModal);
    dom.cancelTaskEditModalBtn.addEventListener('click', closeTaskEditModal);
    dom.taskEditForm.addEventListener('submit', saveTaskEdit);
    dom.deleteTaskFromEditBtn.addEventListener('click', () => {
      const taskId = dom.editTaskId.value;
      deleteTask(taskId);
      closeTaskEditModal();
    });

    // Settings Modal events & preferences
    if (dom.openSettingsSidebarBtn) {
      dom.openSettingsSidebarBtn.addEventListener('click', openSettingsModal);
    }
    if (dom.openSettingsTopBtn) {
      dom.openSettingsTopBtn.addEventListener('click', openSettingsModal);
    }
    if (dom.closeSettingsModalBtn) {
      dom.closeSettingsModalBtn.addEventListener('click', closeSettingsModal);
    }
    if (dom.saveUserNameBtn) {
      dom.saveUserNameBtn.addEventListener('click', () => {
        saveUserNameFromSettings(false);
      });
    }
    if (dom.settingsUserNameInput) {
      dom.settingsUserNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          saveUserNameFromSettings(false);
        }
      });
    }
    if (dom.doneSettingsModalBtn) {
      dom.doneSettingsModalBtn.addEventListener('click', closeSettingsModal);
    }
    if (dom.settingsLanguageSelect) {
      dom.settingsLanguageSelect.addEventListener('change', (e) => {
        changeLanguage(e.target.value);
      });
    }
    if (dom.settingsSoundToggle) {
      dom.settingsSoundToggle.addEventListener('change', (e) => {
        state.soundEnabled = !!e.target.checked;
        localStorage.setItem(SOUND_KEY, state.soundEnabled);
        if (dom.settingsSoundStatusLabel) {
          dom.settingsSoundStatusLabel.textContent = state.soundEnabled ? t('sound_enabled') : t('sound_muted');
        }
        if (dom.settingsSoundIcon) {
          dom.settingsSoundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
        }
        showToast(state.soundEnabled ? t('toast_sound_on') : t('toast_sound_off'), 'info');
        if (state.soundEnabled) SoundFX.complete();
      });
    }
    if (dom.exportDataBtn) {
      dom.exportDataBtn.addEventListener('click', exportData);
    }
    if (dom.importDataFileInput) {
      dom.importDataFileInput.addEventListener('change', (e) => importData(e.target.files[0]));
    }
    if (dom.resetDemoDataBtn) {
      dom.resetDemoDataBtn.addEventListener('click', addSampleTasks);
    }
    if (dom.settingsClearHistoryBtn) {
      dom.settingsClearHistoryBtn.addEventListener('click', clearHistory);
    }

    // Search bar
    dom.taskSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      renderAll();
    });
    dom.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.taskSearchInput.value = '';
      renderAll();
    });

    // Sort selector
    dom.taskSortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderTasks();
      SoundFX.click();
    });

    // Filter state tabs (All / Active / Completed)
    const filterStateButtons = [
      { btn: dom.viewAllStateBtn, val: 'all' },
      { btn: dom.viewActiveStateBtn, val: 'active' },
      { btn: dom.viewCompletedStateBtn, val: 'completed' }
    ];
    filterStateButtons.forEach(({ btn, val }) => {
      btn.addEventListener('click', () => {
        filterStateButtons.forEach(b => b.btn.classList.remove('active'));
        btn.classList.add('active');
        state.filterState = val;
        renderTasks();
        SoundFX.click();
      });
    });

    // Sound toggle moved to Settings Modal

    // Empty state write button
    dom.emptyStateAddBtn.addEventListener('click', () => {
      dom.taskMessageInput.focus();
    });

    // Activity History View Controls
    if (dom.historyFilterTabs) {
      dom.historyFilterTabs.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.historyFilter = btn.dataset.historyFilter || 'all';
          SoundFX.chipSelect();
          renderHistoryView();
        });
      });
    }
    if (dom.historyFolderFilter) {
      dom.historyFolderFilter.addEventListener('change', (e) => {
        state.historyFolderId = e.target.value || '';
        SoundFX.chipSelect();
        renderHistoryView();
      });
    }
    if (dom.clearHistoryBtn) {
      dom.clearHistoryBtn.addEventListener('click', () => {
        clearHistory();
      });
    }

    // Collaboration & Invite Modal Listeners
    if (dom.toggleCollabBtn) {
      dom.toggleCollabBtn.addEventListener('click', () => {
        const activeFolder = getActiveFolder();
        if (activeFolder) {
          toggleFolderCollaboration(activeFolder);
        }
      });
    }
    if (dom.viewHeaderInviteBtn) {
      dom.viewHeaderInviteBtn.addEventListener('click', () => {
        openInviteModal(getActiveFolder());
      });
    }
    if (dom.viewHeaderChatBtn) {
      dom.viewHeaderChatBtn.addEventListener('click', () => {
        toggleProjectChat(null, getActiveFolder());
      });
    }
    if (dom.closeInviteModalBtn) {
      dom.closeInviteModalBtn.addEventListener('click', closeInviteModal);
    }
    if (dom.doneInviteModalBtn) {
      dom.doneInviteModalBtn.addEventListener('click', closeInviteModal);
    }
    const whitelistForm = dom.whitelistEmailForm || dom.inviteMemberForm;
    if (whitelistForm) {
      whitelistForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const folder = (state.inviteModalFolderId && state.folders.find(f => f && f.id === state.inviteModalFolderId)) || getActiveFolder();
        const emailInput = dom.whitelistEmailInput || dom.inviteEmailInput;
        const roleSelect = dom.whitelistRoleSelect || dom.inviteRoleSelect;
        const email = emailInput ? emailInput.value : '';
        const role = roleSelect ? roleSelect.value : 'member';
        addEmailToWhitelist(folder, email, role);
      });
    }

    // Small Project Chat Listeners
    if (dom.chatFloatingBtn) {
      dom.chatFloatingBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleProjectChat(true, getActiveFolder());
      });
    }
    if (dom.minimizeChatBtn) {
      dom.minimizeChatBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleProjectChat(false);
      });
    }
    if (dom.newChatBtn) {
      dom.newChatBtn.addEventListener('click', (e) => {
        e.preventDefault();
        startNewProjectChat(getActiveFolder());
      });
    }
    if (dom.closeChatBtn) {
      dom.closeChatBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleProjectChat(false);
      });
    }
    if (dom.chatMessageForm) {
      dom.chatMessageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = dom.chatMessageInput ? dom.chatMessageInput.value : '';
        if (text && text.trim()) {
          sendChatMessage(getActiveFolder(), text);
        }
      });
    }
    if (dom.chatMessageInput) {
      dom.chatMessageInput.addEventListener('input', () => {
        const hasText = dom.chatMessageInput.value.trim().length > 0;
        if (!hasText) {
          clearTimeout(typingIdleTimer);
          broadcastCurrentTyping(false);
          return;
        }

        // Throttle typing broadcasts to once every 2 seconds
        if (!typingThrottleTimer) {
          broadcastCurrentTyping(true);
          typingThrottleTimer = setTimeout(() => {
            typingThrottleTimer = null;
          }, 2000);
        }

        // Auto-clear typing indicator after 3.5s of inactivity
        clearTimeout(typingIdleTimer);
        typingIdleTimer = setTimeout(() => {
          broadcastCurrentTyping(false);
        }, 3500);
      });

      dom.chatMessageInput.addEventListener('blur', () => {
        clearTimeout(typingIdleTimer);
        broadcastCurrentTyping(false);
      });

      dom.chatMessageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
          e.preventDefault();
          const text = dom.chatMessageInput.value;
          if (text && text.trim()) {
            sendChatMessage(getCurrentViewCollabFolder(), text);
          }
        }
      });
    }

    // Global click listener to close popovers and backdrop clicks
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.meta-dropdown-wrap')) {
        closeAllDropdowns();
      }

      // Close modals on clicking backdrop
      if (e.target.classList.contains('modal-backdrop')) {
        e.target.classList.remove('open');
      }
    });

    // Escape key + zero-clutter power keyboard shortcuts (/, Ctrl+K, N, Ctrl+Z)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (dom.aiGuideModal && dom.aiGuideModal.classList.contains('open')) {
          closeAiGuideModal();
          return;
        }
        closeAllDropdowns();
        closeCategoryModal();
        closeFolderModal();
        closeTaskEditModal();
        closeSettingsModal();
        closeInviteModal();
        return;
      }

      const anyModalOpen = Boolean(document.querySelector('.modal-backdrop.open'));
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !anyModalOpen) {
        e.preventDefault();
        if (dom.taskSearchInput) {
          dom.taskSearchInput.focus();
          dom.taskSearchInput.select();
        }
        return;
      }

      if (isTyping || anyModalOpen || e.altKey) return;

      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && lastDeletedTaskSnapshot) {
        e.preventDefault();
        undoLastDeletedTask();
        return;
      }

      if (!e.ctrlKey && !e.metaKey && e.key === '/') {
        e.preventDefault();
        if (dom.taskSearchInput) {
          dom.taskSearchInput.focus();
          dom.taskSearchInput.select();
        }
        return;
      }

      if (!e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'n') {
        if (dom.taskMessageInput && state.activeView && state.activeView.type !== 'history') {
          e.preventDefault();
          dom.taskMessageInput.focus();
        }
      }
    });

    setupVoiceInput();

    // Quick Add Attachments (button, file input, drag-and-drop, clipboard paste)
    if (dom.entryAttachBtn && dom.entryAttachmentInput) {
      dom.entryAttachBtn.addEventListener('click', () => dom.entryAttachmentInput.click());
      dom.entryAttachmentInput.addEventListener('change', (e) => {
        handleIncomingFiles(e.target.files, 'entry');
        e.target.value = '';
      });
    }
    if (dom.quickEntryCard) {
      dom.quickEntryCard.addEventListener('dragover', (e) => {
        e.preventDefault();
        dom.quickEntryCard.classList.add('is-dragover');
      });
      dom.quickEntryCard.addEventListener('dragleave', (e) => {
        if (!dom.quickEntryCard.contains(e.relatedTarget)) {
          dom.quickEntryCard.classList.remove('is-dragover');
        }
      });
      dom.quickEntryCard.addEventListener('drop', (e) => {
        e.preventDefault();
        dom.quickEntryCard.classList.remove('is-dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          handleIncomingFiles(e.dataTransfer.files, 'entry');
        }
      });
    }
    if (dom.taskMessageInput) {
      dom.taskMessageInput.addEventListener('paste', (e) => {
        const items = e.clipboardData && e.clipboardData.files;
        if (items && items.length) {
          handleIncomingFiles(items, 'entry');
        }
      });
    }

    // Edit Task Modal Attachments (dropzone, click, drag-and-drop, paste)
    if (dom.editTaskAttachmentDropzone && dom.editTaskAttachmentInput) {
      dom.editTaskAttachmentDropzone.addEventListener('click', () => dom.editTaskAttachmentInput.click());
      dom.editTaskAttachmentDropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dom.editTaskAttachmentInput.click();
        }
      });
      dom.editTaskAttachmentInput.addEventListener('change', (e) => {
        handleIncomingFiles(e.target.files, 'edit');
        e.target.value = '';
      });
      dom.editTaskAttachmentDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dom.editTaskAttachmentDropzone.classList.add('is-dragover');
      });
      dom.editTaskAttachmentDropzone.addEventListener('dragleave', () => {
        dom.editTaskAttachmentDropzone.classList.remove('is-dragover');
      });
      dom.editTaskAttachmentDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dom.editTaskAttachmentDropzone.classList.remove('is-dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          handleIncomingFiles(e.dataTransfer.files, 'edit');
        }
      });
    }
    if (dom.taskEditModal) {
      dom.taskEditModal.addEventListener('paste', (e) => {
        if (!dom.taskEditModal.classList.contains('open')) return;
        const files = e.clipboardData && e.clipboardData.files;
        if (files && files.length) handleIncomingFiles(files, 'edit');
      });
    }

    // AI Connection Step-by-Step Guide Modal
    if (dom.openAiGuideBtn) {
      dom.openAiGuideBtn.addEventListener('click', () => openAiGuideModal('quick'));
    }
    if (dom.openAiGuideFromInviteBtn) {
      dom.openAiGuideFromInviteBtn.addEventListener('click', () => openAiGuideModal('quick'));
    }
    if (dom.closeAiGuideBtn) {
      dom.closeAiGuideBtn.addEventListener('click', closeAiGuideModal);
    }
    if (dom.doneAiGuideBtn) {
      dom.doneAiGuideBtn.addEventListener('click', closeAiGuideModal);
    }
    if (dom.aiGuideOpenSettingsBtn) {
      dom.aiGuideOpenSettingsBtn.addEventListener('click', () => {
        closeAiGuideModal();
        if (dom.inviteMemberModal && dom.inviteMemberModal.classList.contains('open')) {
          closeInviteModal();
        }
        openAiSettingsPrompt();
      });
    }
    if (dom.aiGuideTabs) {
      dom.aiGuideTabs.querySelectorAll('[data-guide-tab]').forEach(btn => {
        btn.addEventListener('click', () => switchAiGuideTab(btn.dataset.guideTab));
      });
    }

    // Header AI Toggle Pill & Chat AI Mode Chip
    if (dom.toggleProjectAiBtn) {
      dom.toggleProjectAiBtn.addEventListener('click', () => {
        const activeFolder = getActiveFolder();
        if (activeFolder) toggleFolderAI(activeFolder);
      });
    }
    if (dom.chatAiModeBtn) {
      dom.chatAiModeBtn.addEventListener('click', () => {
        const folder = getCurrentViewCollabFolder();
        if (!folder || !folder.aiEnabled) return;
        folder.aiChatMode = folder.aiChatMode === 'mention' ? 'all' : 'mention';
        saveState(false, true);
        renderProjectChat(folder);
      });
    }

    // Settings AI Integrations & MCP Key Controls
    if (dom.settingsAiInteractToggle && window.TaskerAI) {
      dom.settingsAiInteractToggle.addEventListener('change', (e) => {
        window.TaskerAI.saveConfig({ interactiveEnabled: !!e.target.checked });
        showToast(e.target.checked ? '🤖 AI Interaction enabled!' : 'AI Interaction disabled.', 'info');
        renderAll();
      });
    }
    if (dom.settingsAiAutoCompleteToggle && window.TaskerAI) {
      dom.settingsAiAutoCompleteToggle.addEventListener('change', (e) => {
        window.TaskerAI.saveConfig({ autoCompleteTasks: !!e.target.checked });
      });
    }
    if (dom.aiProviderPills && window.TaskerAI) {
      dom.aiProviderPills.querySelectorAll('[data-ai-provider]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextProvider = btn.dataset.aiProvider;
          const patch = { provider: nextProvider };
          if (nextProvider === 'antigravity') {
            const curCfg = window.TaskerAI.getConfig();
            if (curCfg.antigravityMode !== 'bridge') patch.antigravityMode = 'browser';
          }
          window.TaskerAI.saveConfig(patch);
          if (dom.settingsAiProviderSelect) dom.settingsAiProviderSelect.value = nextProvider;
          if (dom.settingsAiTestResult) dom.settingsAiTestResult.style.display = 'none';
          syncAiSettingsUI();
          renderAll();
        });
      });
    }
    if (dom.settingsAiProviderSelect && window.TaskerAI) {
      dom.settingsAiProviderSelect.addEventListener('change', (e) => {
        window.TaskerAI.saveConfig({ provider: e.target.value });
        syncAiSettingsUI();
        renderAll();
      });
    }
    document.querySelectorAll('[data-toggle-secret]').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById(btn.dataset.toggleSecret);
        if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
      });
    });

    const showAiTestResult = (ok, text) => {
      if (!dom.settingsAiTestResult) return;
      dom.settingsAiTestResult.style.display = 'block';
      dom.settingsAiTestResult.className = `ai-test-result ${ok ? 'ok' : 'err'}`;
      dom.settingsAiTestResult.textContent = text;
    };

    const syncSharedGeminiKey = (val) => {
      window.TaskerAI.saveSecrets({ geminiKey: val });
      if (dom.settingsGeminiKeyInput && dom.settingsGeminiKeyInput.value !== val) {
        dom.settingsGeminiKeyInput.value = val;
      }
      if (dom.settingsAntigravityKeyInput && dom.settingsAntigravityKeyInput.value !== val) {
        dom.settingsAntigravityKeyInput.value = val;
      }
    };

    if (dom.settingsGeminiKeyInput && window.TaskerAI) {
      dom.settingsGeminiKeyInput.addEventListener('input', (e) => syncSharedGeminiKey(e.target.value.trim()));
    }
    if (dom.settingsAntigravityKeyInput && window.TaskerAI) {
      dom.settingsAntigravityKeyInput.addEventListener('input', (e) => syncSharedGeminiKey(e.target.value.trim()));
    }
    if (dom.settingsGeminiModelInput && window.TaskerAI) {
      dom.settingsGeminiModelInput.addEventListener('change', (e) => window.TaskerAI.saveConfig({ geminiModel: e.target.value }));
    }
    if (dom.testGeminiKeyBtn && window.TaskerAI) {
      dom.testGeminiKeyBtn.addEventListener('click', async () => {
        const key = (dom.settingsGeminiKeyInput.value || '').trim();
        if (!key) {
          showAiTestResult(false, "Paste your API key first — click 'Get Free Key ↗' above to grab one in seconds.");
          if (dom.settingsGeminiKeyInput) dom.settingsGeminiKeyInput.focus();
          return;
        }
        syncSharedGeminiKey(key);
        window.TaskerAI.saveConfig({ provider: 'gemini', geminiModel: dom.settingsGeminiModelInput.value });
        showAiTestResult(true, 'Connecting to Gemini...');
        const res = await window.TaskerAI.testConnection('gemini');
        if (res.ok) {
          window.TaskerAI.saveConfig({ interactiveEnabled: true });
          showAiTestResult(true, `✅ Connected & Active (${res.model}) — AI is ready to do tasks and chat!`);
          showToast('🤖 AI Connected & Enabled!', 'success');
        } else {
          showAiTestResult(false, `❌ ${res.error}`);
        }
        syncAiSettingsUI();
        renderAll();
      });
    }

    if (dom.settingsClaudeKeyInput && window.TaskerAI) {
      dom.settingsClaudeKeyInput.addEventListener('input', (e) => window.TaskerAI.saveSecrets({ claudeKey: e.target.value.trim() }));
    }
    if (dom.settingsClaudeModelInput && window.TaskerAI) {
      dom.settingsClaudeModelInput.addEventListener('change', (e) => window.TaskerAI.saveConfig({ claudeModel: e.target.value }));
    }
    if (dom.testClaudeKeyBtn && window.TaskerAI) {
      dom.testClaudeKeyBtn.addEventListener('click', async () => {
        const key = (dom.settingsClaudeKeyInput.value || '').trim();
        if (!key) {
          showAiTestResult(false, "Paste your API key first — click 'Get API Key ↗' above to grab one in seconds.");
          if (dom.settingsClaudeKeyInput) dom.settingsClaudeKeyInput.focus();
          return;
        }
        window.TaskerAI.saveSecrets({ claudeKey: key });
        window.TaskerAI.saveConfig({ provider: 'claude', claudeModel: dom.settingsClaudeModelInput.value });
        showAiTestResult(true, 'Connecting to Claude...');
        const res = await window.TaskerAI.testConnection('claude');
        if (res.ok) {
          window.TaskerAI.saveConfig({ interactiveEnabled: true });
          showAiTestResult(true, `✅ Connected & Active (${res.model}) — AI is ready to do tasks and chat!`);
          showToast('🤖 AI Connected & Enabled!', 'success');
        } else {
          showAiTestResult(false, `❌ ${res.error}`);
        }
        syncAiSettingsUI();
        renderAll();
      });
    }

    if (dom.connectAntigravityBrowserBtn && window.TaskerAI) {
      dom.connectAntigravityBrowserBtn.addEventListener('click', async () => {
        const key = (dom.settingsAntigravityKeyInput.value || '').trim();
        if (!key) {
          showAiTestResult(false, "Paste your API key first — click 'Get Free Key ↗' above to grab one in seconds.");
          if (dom.settingsAntigravityKeyInput) dom.settingsAntigravityKeyInput.focus();
          return;
        }
        syncSharedGeminiKey(key);
        window.TaskerAI.saveConfig({ provider: 'antigravity', antigravityMode: 'browser' });
        showAiTestResult(true, 'Connecting to Antigravity...');
        const res = await window.TaskerAI.testConnection('antigravity', 'browser');
        if (res.ok) {
          window.TaskerAI.saveConfig({ interactiveEnabled: true });
          showAiTestResult(true, `✅ Connected & Active (${res.model}) — AI is ready to do tasks and chat!`);
          showToast('🤖 AI Connected & Enabled!', 'success');
        } else {
          showAiTestResult(false, `❌ ${res.error}`);
        }
        syncAiSettingsUI();
        renderAll();
      });
    }

    if (dom.settingsAntigravityUrlInput && window.TaskerAI) {
      dom.settingsAntigravityUrlInput.addEventListener('input', (e) => window.TaskerAI.saveConfig({ antigravityUrl: e.target.value.trim() }));
    }
    if (dom.settingsAntigravityTokenInput && window.TaskerAI) {
      dom.settingsAntigravityTokenInput.addEventListener('input', (e) => window.TaskerAI.saveSecrets({ antigravityToken: e.target.value.trim() }));
    }
    if (dom.testAntigravityBtn && window.TaskerAI) {
      dom.testAntigravityBtn.addEventListener('click', async () => {
        window.TaskerAI.saveConfig({ provider: 'antigravity', antigravityUrl: (dom.settingsAntigravityUrlInput.value || '').trim() });
        window.TaskerAI.saveSecrets({ antigravityToken: (dom.settingsAntigravityTokenInput.value || '').trim() });
        showAiTestResult(true, 'Testing Antigravity local bridge...');
        const res = await window.TaskerAI.testConnection('antigravity', 'bridge');
        if (res.ok) {
          window.TaskerAI.saveConfig({ provider: 'antigravity', antigravityMode: 'bridge', interactiveEnabled: true });
          showAiTestResult(true, `✅ Bridge online (${res.model})`);
          showToast('🤖 AI Connected & Enabled!', 'success');
        } else {
          showAiTestResult(false, `❌ ${res.error}`);
        }
        syncAiSettingsUI();
        renderAll();
      });
    }

    if (dom.generateMcpKeyBtn && window.TaskerAI) {
      dom.generateMcpKeyBtn.addEventListener('click', async () => {
        const res = await window.TaskerAI.generateMcpKey();
        syncAiSettingsUI();
        if (window.CloudSync) {
          if (typeof window.CloudSync.startMcpBridge === 'function') window.CloudSync.startMcpBridge(res.keyHash);
          if (typeof window.CloudSync.syncMcpWorkspace === 'function') {
            window.CloudSync.syncMcpWorkspace(res.keyHash, {
              tasks: state.tasks,
              folders: state.folders,
              categories: state.categories,
              history: state.history,
              historyClearedAt: state.historyClearedAt || 0
            });
          }
        }
        showToast('🔑 MCP API Key generated!', 'success');
      });
    }
    if (dom.revokeMcpKeyBtn && window.TaskerAI) {
      dom.revokeMcpKeyBtn.addEventListener('click', async () => {
        if (!window.confirm('Revoke your Tasker Up! MCP API Key? Connected agents will lose access.')) return;
        const oldHash = window.TaskerAI.revokeMcpKey();
        if (oldHash && window.CloudSync && typeof window.CloudSync.revokeMcpBridge === 'function') {
          await window.CloudSync.revokeMcpBridge(oldHash);
        }
        syncAiSettingsUI();
        showToast('MCP API Key revoked.', 'info');
      });
    }
    if (dom.copyMcpKeyBtn && dom.mcpApiKeyDisplay) {
      dom.copyMcpKeyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(dom.mcpApiKeyDisplay.value).then(() => showToast('Copied API key!', 'success'));
        }
      });
    }
    if (dom.mcpClientTabs) {
      dom.mcpClientTabs.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => renderMcpSnippet(btn.dataset.mcpClient));
      });
    }
    if (dom.copyMcpConfigBtn && dom.mcpConfigPreview) {
      dom.copyMcpConfigBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(dom.mcpConfigPreview.textContent).then(() => showToast('Copied MCP config JSON!', 'success'));
        }
      });
    }
    if (dom.copyMcpPromptBtn && dom.mcpPromptPreview) {
      dom.copyMcpPromptBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(dom.mcpPromptPreview.textContent).then(() => showToast('✨ Copied AI setup prompt! Paste it into your AI.', 'success'));
        }
      });
    }
    if (dom.guideMcpPromptTabs) {
      dom.guideMcpPromptTabs.querySelectorAll('[data-guide-mcp-client]').forEach(btn => {
        btn.addEventListener('click', () => renderGuideMcpPrompt(btn.dataset.guideMcpClient));
      });
    }
    if (dom.guideCopyMcpPromptBtn && dom.guideMcpPromptPreview) {
      dom.guideCopyMcpPromptBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(dom.guideMcpPromptPreview.textContent).then(() => showToast('✨ Copied AI setup prompt! Paste it into your AI.', 'success'));
        }
      });
    }

    window.addEventListener('tasker:cloud-ready', () => {
      ensureCollabListeners();
    });

    // Cloud Sync event bridges
    window.addEventListener('tasker:get-workspace', (e) => {
      // Use JSON serialize/parse to strip any stray undefined keys before cloud dispatch
      e.detail.data = {
        folders: JSON.parse(JSON.stringify(state.folders || [])),
        categories: JSON.parse(JSON.stringify(state.categories || [])),
        tasks: JSON.parse(JSON.stringify(state.tasks || [])),
        history: JSON.parse(JSON.stringify(state.history || [])),
        historyClearedAt: state.historyClearedAt || 0,
        personalAiChat: JSON.parse(JSON.stringify(state.personalAiChat || [])),
        personalAiChatResetAt: state.personalAiChatResetAt || 0
      };
    });

    window.addEventListener('tasker:shared-project-update', (e) => {
      const { folderId, data } = e.detail;
      if (!folderId || !data) return;
      handleSharedProjectIncomingSync(folderId, data);
    });

    window.addEventListener('tasker:shared-project-removed', (e) => {
      const { folderId } = e.detail;
      if (!folderId) return;
      const f = state.folders.find(fold => fold.id === folderId);
      if (f) {
        if (!f.isJoined) {
          f.isCollaborative = false;
          if (f.color === COLLAB_PROJECT_COLOR) f.color = '#6366f1';
          if (dom.projectChatWidget) {
            dom.projectChatWidget.style.display = 'none';
            dom.projectChatWidget.classList.remove('is-visible');
          }
          if (dom.chatWindow) dom.chatWindow.style.display = 'none';
          state.isChatOpen = false;
          saveState(true);
          renderAll();
        }
      }
    });

    window.addEventListener('tasker:remote-update', (e) => {
      const { folders, categories, tasks, history, historyClearedAt, personalAiChat, personalAiChatResetAt } = e.detail;
      const isFromMcp = Boolean(e.detail && e.detail.source === 'mcp');
      if (typeof historyClearedAt === 'number' && historyClearedAt > (state.historyClearedAt || 0)) {
        state.historyClearedAt = historyClearedAt;
      }
      if (typeof personalAiChatResetAt === 'number' && personalAiChatResetAt > (state.personalAiChatResetAt || 0)) {
        state.personalAiChatResetAt = personalAiChatResetAt;
      }
      if (folders && Array.isArray(folders)) {
        const prevCollabMsgIds = new Map();
        if (isFromMcp) {
          state.folders.forEach(lf => {
            if (lf && isFolderCollaborative(lf) && Array.isArray(lf.chat)) {
              prevCollabMsgIds.set(lf.id, new Set(lf.chat.map(m => m && m.id).filter(Boolean)));
            }
          });
        }
        // Filter out any folders the user deleted locally!
        const validRemoteFolders = folders.filter(f => f && !isFolderDeleted(f.id));
        const collabFolders = state.folders.filter(f => f && (f.isCollaborative || f.isJoined) && !isFolderDeleted(f.id));
        const mergedFolders = [...validRemoteFolders];
        collabFolders.forEach(cf => {
          const idx = mergedFolders.findIndex(f => f.id === cf.id);
          if (idx === -1) {
            mergedFolders.push(cf);
          } else {
            // Keep local non-collaborative setting if user turned it off locally
            if (cf.isCollaborative === false) {
              mergedFolders[idx].isCollaborative = false;
              if (mergedFolders[idx].color === COLLAB_PROJECT_COLOR) mergedFolders[idx].color = '#6366f1';
            } else {
              mergedFolders[idx].isCollaborative = cf.isCollaborative;
            }
            mergedFolders[idx].isJoined = cf.isJoined;
            if (cf.members && cf.members.length) mergedFolders[idx].members = cf.members;
            mergedFolders[idx].chat = mergeChatMessages(mergedFolders[idx].chat, cf.chat, Math.max(mergedFolders[idx].chatResetAt || 0, cf.chatResetAt || 0));
          }
        });

        // Ensure any local folder where user disabled collaboration stays non-collaborative
        mergedFolders.forEach(mf => {
          const localMatch = state.folders.find(lf => lf.id === mf.id);
          if (localMatch && localMatch.isCollaborative === false) {
            mf.isCollaborative = false;
            if (mf.color === COLLAB_PROJECT_COLOR) mf.color = '#6366f1';
          }
        });

        state.folders = mergedFolders.filter(f => !isFolderDeleted(f.id));

        if (isFromMcp && window.CloudSync && typeof window.CloudSync.sendProjectChatMessage === 'function') {
          state.folders.forEach(mf => {
            if (mf && isFolderCollaborative(mf) && Array.isArray(mf.chat)) {
              const prevIds = prevCollabMsgIds.get(mf.id) || new Set();
              mf.chat.forEach(m => {
                if (m && (m.isAi || m.role === 'ai') && m.id && !prevIds.has(m.id)) {
                  window.CloudSync.sendProjectChatMessage(mf.id, m);
                }
              });
            }
          });
        }
      }
      if (categories && Array.isArray(categories)) {
        const validCategories = categories.filter(c => c && !isFolderDeleted(c.folderId));
        const collabCatIds = new Set(
          state.folders.filter(f => f && (f.isCollaborative || f.isJoined) && !isFolderDeleted(f.id)).map(f => f.id)
        );
        const collabCats = state.categories.filter(c => c && collabCatIds.has(c.folderId));
        const mergedCats = [...validCategories];
        collabCats.forEach(cc => {
          if (!mergedCats.some(c => c.id === cc.id)) {
            mergedCats.push(cc);
          }
        });
        state.categories = mergedCats.filter(c => c && !isFolderDeleted(c.folderId));
      }
      if (tasks && Array.isArray(tasks)) {
        const validTasks = tasks.filter(t => t && !isFolderDeleted(t.folderId));
        const collabFolderIds = new Set(
          state.folders.filter(f => f && (f.isCollaborative || f.isJoined) && !isFolderDeleted(f.id)).map(f => f.id)
        );
        const collabTasks = state.tasks.filter(t => t && collabFolderIds.has(t.folderId));
        const mergedTasks = [...validTasks];
        collabTasks.forEach(ct => {
          const existingIdx = mergedTasks.findIndex(t => t.id === ct.id);
          if (existingIdx === -1) {
            mergedTasks.push(ct);
          } else {
            if (ct.memberCompleted) {
              mergedTasks[existingIdx].memberCompleted = true;
              mergedTasks[existingIdx].completed = ct.completed;
              mergedTasks[existingIdx].completedBy = ct.completedBy;
              mergedTasks[existingIdx].completedAt = ct.completedAt;
            }
          }
        });
        state.tasks = mergedTasks.filter(t => t && !isFolderDeleted(t.folderId));
      }
      if (Array.isArray(history)) {
        mergeHistoryEntries(history);
      }
      syncHistoryFromTasks();
      ensureCollabListeners();
      if (Array.isArray(personalAiChat)) {
        const mergedPersonal = mergeChatMessages(state.personalAiChat, personalAiChat, state.personalAiChatResetAt || 0);
        state.personalAiChat = (window.TaskerAI && typeof window.TaskerAI.isMcpBridgeActive === 'function' && window.TaskerAI.isMcpBridgeActive())
          ? stripStaleAiHintMessages(mergedPersonal)
          : mergedPersonal;
        savePersonalAiChat(true);
      }
      saveState(!isFromMcp);
      renderAll();
      if (isFromMcp) {
        if (state.typingMap) {
          Object.keys(state.typingMap).forEach(k => {
            if (state.typingMap[k] && state.typingMap[k].__ai__) {
              delete state.typingMap[k].__ai__;
            }
          });
        }
        SoundFX.chatReceive();
        if (state.isChatOpen) {
          if (state.activeCollabFolderId === '__personal_ai__') {
            renderProjectChat('__personal_ai__', true);
            renderTypingIndicator('__personal_ai__');
          } else if (state.activeCollabFolderId) {
            const openF = state.folders.find(f => f && f.id === state.activeCollabFolderId);
            if (openF) {
              markChatRead(openF.id);
              renderProjectChat(openF, true);
              renderTypingIndicator(openF.id);
            }
          }
        }
      }
    });
  }

  // ==========================================
  // 17. UTILITY FUNCTIONS
  // ==========================================
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatDuePretty(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;

    const todayStr = getLocalDateString();
    if (dateStr === todayStr) return t('date_today');

    const tmrwStr = getOffsetDateString(1);
    if (dateStr === tmrwStr) return t('date_tomorrow');

    const yestStr = getOffsetDateString(-1);
    if (dateStr === yestStr) return t('date_yesterday');

    const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function formatCompletedPretty(timestamp) {
    if (!timestamp) return 'Completed';
    const date = new Date(timestamp);
    const todayStr = getLocalDateString();
    const compStr = getLocalDateString(date);

    const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    if (compStr === todayStr) {
      return `Completed Today at ${timeStr}`;
    }

    if (compStr === getOffsetDateString(-1)) {
      return `Completed Yesterday at ${timeStr}`;
    }

    const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `Completed ${monthDay} at ${timeStr}`;
  }

  function formatFullDateTime(timestamp) {
    if (!timestamp) return '';
    const d = new Date(timestamp);
    return d.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  // ==========================================
  // 18. APP INITIALIZATION
  // ==========================================
  function init() {
    loadInitialState();
    checkUrlJoinInvitation();
    bindEventListeners();
    applyTranslations();
    renderAll();

    // Attach real-time cloud listeners for all collaborative projects
    ensureCollabListeners();

    // Periodic sweep for expired typing indicators (every 1 second)
    setInterval(() => {
      if (state.isChatOpen) {
        renderTypingIndicator(state.activeCollabFolderId || (getActiveFolder() && getActiveFolder().id));
      }
    }, 1000);
  }

  // Boot on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose application interface
  window.TaskerApp = {
    getState: () => state,
    addSampleTasks,
    clearHistory,
    syncHistoryFromTasks,
    handleSharedProjectIncomingSync,
    checkUrlJoinInvitation,
    generateProjectInviteLink,
    serializeProjectPackage,
    toggleFolderAI,
    runAiOnTask,
    renderAll
  };

})();
