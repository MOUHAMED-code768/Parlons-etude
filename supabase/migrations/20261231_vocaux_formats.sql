-- Parlons Études — vocaux : fichiers audio seulement.
-- À appliquer APRÈS la mise en ligne du site : l'ancienne version envoie « audio/webm;codecs=opus »,
-- que ce réglage pourrait refuser.
update storage.buckets
set allowed_mime_types = array['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/aac', 'audio/x-m4a', 'audio/wav']
where id = 'audios';
