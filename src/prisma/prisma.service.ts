import { Inject, Injectable, OnModuleInit, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { PrismaClient } from "@prisma/client";
import type { Request } from "express";

@Injectable({ scope: Scope.REQUEST })
export class PrismaService extends PrismaClient implements OnModuleInit {

    constructor(@Inject(REQUEST) private readonly req: Request) {
        super();
    }

    
    onModuleInit() {

        console.log("PrismaService initialized");

        (this as any).$use(async (params, next) => {
            const tenantId = this.req["tenantId"];
            const user = this.req["user"];
            const tenantModels = ["User", "Products"];
            console.log("Prisma middleware", { tenantId, user });

            if(user?.role === "SUPERADMIN") {
            // If user is super admin, allow all actions
            console.log("SUPERADMIN access");
            return next(params);
            }

            if (!tenantId || !tenantModels.includes(params.model)) {
            return next(params); // no tenant scoping
            }
            
            // ensure where includes tenantId for reads, updates and deletes
            if (['findFirst', 'findMany', 'findUnique', 'count', 'update', 'updateMany', 'delete', 'deleteMany'].includes(params.action)) {
            params.args = params.args ?? {};
            params.args.where = { AND: [{ tenantId }, ...params.args.where] };
            }

            // for create, set tenantId if not provided
            if (params.action === 'create' || params.action === 'createMany') {
            if(params.args?.data && !params.args.data.tenantId) {
                params.args.data.tenantId = tenantId;
            }
            }

            return next(params);
        });
    }
}