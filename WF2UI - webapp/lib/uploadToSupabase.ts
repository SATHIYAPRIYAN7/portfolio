import { supabase } from './supabaseClient';

export async function uploadImageToSupabase(file: File, uid: string): Promise<string | null> {
  try {
    const fileName = `Wireframe_To_Code/${uid}-${Date.now()}.png`; // Added timestamp for uniqueness

    // Upload the file
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('wireframes')
      .upload(fileName, file, {
        contentType: file.type, // Preserve original content type
        upsert: true // Overwrite if file exists
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return null;
    }

    // Get public URL
    const { data: { publicUrl } } = await supabase.storage
      .from('wireframes')
      .getPublicUrl(uploadData.path);

    return publicUrl;
  } catch (error) {
    console.error('Error in uploadImageToSupabase:', error);
    return null;
  }
}