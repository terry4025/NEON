import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email } = body;

        if (!email || !email.includes("@")) {
            return NextResponse.json(
                { message: "유효하지 않은 이메일 주소입니다." },
                { status: 400 }
            );
        }

        // Supabase DB insert
        const { data, error } = await supabase
            .from("subscribers")
            .insert([{ email: email }]);

        if (error) {
            console.error("Supabase Error:", error);
            // 이미 구독중인 이메일 (Unique 제약조건) 등 처리
            if (error.code === "23505") {
                return NextResponse.json(
                    { message: "이미 구독 중인 이메일입니다." },
                    { status: 409 }
                );
            }
            return NextResponse.json(
                { message: "구독 처리 중 서버 오류가 발생했습니다." },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { message: "구독이 성공적으로 완료되었습니다.", data },
            { status: 201 }
        );

    } catch (err) {
        return NextResponse.json(
            { message: "잘못된 요청입니다." },
            { status: 400 }
        );
    }
}
